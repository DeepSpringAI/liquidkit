import { afterEach, describe, expect, it, vi } from 'vitest'
import { LENS_SHIFT, attachSourceLens, filterBlockers, lensScale, lensTargets } from './sourceLens'

function rect(x: number, y: number, width: number, height: number) {
  return {
    x,
    y,
    width,
    height,
    left: x,
    top: y,
    right: x + width,
    bottom: y + height,
    toJSON() {},
  } as DOMRect
}

function place(node: Element, box: DOMRect) {
  node.getBoundingClientRect = () => box
}

afterEach(() => {
  document.body.innerHTML = ''
  vi.restoreAllMocks()
})

describe('lensScale', () => {
  it('bends both axes by the same pixel distance where WebKit scales each axis', () => {
    const { scale, x, y } = lensScale(400, 100, false)
    expect(scale * 400 * x).toBeCloseTo(LENS_SHIFT)
    expect(scale * 100 * y).toBeCloseTo(LENS_SHIFT)
    expect(Math.max(x, y)).toBe(1)
  })

  it('bends both axes by the same pixel distance where Gecko scales by the diagonal', () => {
    const { scale, x, y } = lensScale(400, 100, true)
    expect(scale * Math.sqrt((400 * 400 + 100 * 100) / 2)).toBeCloseTo(LENS_SHIFT)
    expect([x, y]).toEqual([1, 1])
  })
})

describe('lensTargets', () => {
  it('filters below a shell that contains a scroller, including the scroller itself', () => {
    document.body.innerHTML =
      '<div id="shell"><nav id="side"></nav><main id="main"><p id="text"></p></main></div>'
    const shell = document.getElementById('shell')!
    const main = document.getElementById('main')!
    place(shell, rect(0, 0, 1000, 800))
    place(document.getElementById('side')!, rect(0, 0, 200, 800))
    place(main, rect(200, 0, 800, 800))
    place(document.getElementById('text')!, rect(220, 20, 400, 40))

    const lens = rect(150, 100, 300, 200)
    expect(lensTargets([shell], lens, [main]).map((node) => node.id)).toEqual(['side', 'main'])
  })

  it('skips content outside the lens and descends through layout-only wrappers', () => {
    document.body.innerHTML =
      '<div id="root"><div id="wrapper"><p id="near"></p><p id="far"></p></div></div>'
    place(document.getElementById('root')!, rect(0, 0, 500, 500))
    place(document.getElementById('wrapper')!, rect(0, 0, 0, 0))
    place(document.getElementById('near')!, rect(10, 10, 100, 20))
    place(document.getElementById('far')!, rect(10, 400, 100, 20))

    const wrapper = document.getElementById('wrapper')!
    const lens = rect(0, 0, 200, 100)
    expect(lensTargets([wrapper], lens, []).map((node) => node.id)).toEqual(['near'])
  })

  it('splits an element too large for one filter surface', () => {
    vi.spyOn(window, 'devicePixelRatio', 'get').mockReturnValue(3)
    document.body.innerHTML = '<div id="page"><section id="a"></section></div>'
    place(document.getElementById('page')!, rect(0, 0, 1400, 4000))
    place(document.getElementById('a')!, rect(0, 0, 1400, 300))

    const page = document.getElementById('page')!
    expect(lensTargets([page], rect(0, 0, 400, 400), []).map((node) => node.id)).toEqual(['a'])
  })
})

describe('filterBlockers', () => {
  it('reports live scrollers and fixed layers, not overflow that cannot scroll', () => {
    document.body.innerHTML =
      '<div id="root"><main id="live" style="overflow-y:auto"></main><div id="idle" style="overflow-y:auto"></div><div id="fixed" style="position:fixed"></div></div>'
    const live = document.getElementById('live')!
    Object.defineProperty(live, 'scrollHeight', { value: 2000 })
    Object.defineProperty(live, 'clientHeight', { value: 800 })

    const found = filterBlockers([document.getElementById('root')!]).map((node) => node.id)
    expect(found).toEqual(['live', 'fixed'])
  })
})

describe('attachSourceLens', () => {
  it('places the map in element fractions and releases the filter on detach', () => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe() {}
        disconnect() {}
      },
    )
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      callback(0)
      return 1
    })
    document.body.innerHTML =
      '<div id="app" data-lk-lens-backdrop><main id="main"></main></div><div id="panel"><span id="surface"></span></div>'
    place(document.getElementById('app')!, rect(0, 0, 1000, 800))
    place(document.getElementById('main')!, rect(0, 0, 1000, 800))
    place(document.getElementById('panel')!, rect(250, 200, 500, 400))

    const detach = attachSourceLens(document.getElementById('surface')!, 'lens', 'data:,map')
    const app = document.getElementById('app')!
    expect(app.style.filter).toMatch(/url\("#lens-source-\d+"\)/)

    const image = document.querySelector('feImage')!
    expect(image.getAttribute('x')).toBe('0.25')
    expect(image.getAttribute('y')).toBe('0.25')
    expect(image.getAttribute('width')).toBe('0.5')
    expect(image.getAttribute('height')).toBe('0.5')
    expect(document.querySelector('filter')!.getAttribute('primitiveUnits')).toBe(
      'objectBoundingBox',
    )

    detach()
    expect(app.style.filter).toBe('')
    expect(document.querySelector('filter')).toBeNull()
    vi.unstubAllGlobals()
  })
})
