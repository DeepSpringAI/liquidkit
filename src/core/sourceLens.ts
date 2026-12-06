// Safari and Firefox cannot bend a backdrop, so the lens filters the content
// behind the glass instead. Three engine facts, measured on iOS Safari 26.5,
// Playwright WebKit and Gecko, shape this file:
//
// 1. WebKit drops an SVG filter on any element that contains a scrolling
//    container. The lens therefore filters the largest elements that hold no
//    scroller and no fixed layer, never a whole application shell.
// 2. WebKit resolves userSpaceOnUse primitive coordinates against the enclosing
//    scroll container, not the filtered element. objectBoundingBox fractions are
//    element-relative in every engine, so the lens map is placed with them.
// 3. In objectBoundingBox units WebKit scales a displacement by the element's
//    width and height separately; Gecko scales it by sqrt((w² + h²) / 2).
//    lensScale() turns both into the same bend in CSS pixels.

/** The bend in CSS pixels; Chromium's backdrop lens uses the same scale. */
export const LENS_SHIFT = 22

// WebKit refuses filter surfaces above 4096² device pixels. The default filter
// region is 120% of the box in each direction, hence the 1.44 factor.
const MAX_FILTER_AREA = 12_000_000

type Paintable = HTMLElement | SVGElement

/**
 * The marked content a lens may sample. A scrolling toolbar samples marked
 * content in its own scope. A detached overlay samples the application surface
 * behind it, never its own controls.
 */
export function lensSources(surface: HTMLElement): HTMLElement[] {
  const scope = surface.closest('[data-lk-lens-scope]')
  if (scope) return Array.from(scope.querySelectorAll<HTMLElement>('[data-lk-lens-source]'))
  return Array.from(
    surface.ownerDocument.querySelectorAll<HTMLElement>('[data-lk-lens-backdrop]'),
  ).filter((node) => !node.contains(surface) && !surface.contains(node))
}

function scrolls(node: Element, style: CSSStyleDeclaration) {
  return (
    (/(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 1) ||
    (/(auto|scroll)/.test(style.overflowX) && node.scrollWidth > node.clientWidth + 1)
  )
}

/** Elements a filtered ancestor would break: live scrollers and fixed layers. */
export function filterBlockers(roots: Element[]): Element[] {
  const found: Element[] = []
  for (const root of roots) {
    for (const node of [root, ...Array.from(root.querySelectorAll('*'))]) {
      const style = getComputedStyle(node)
      if (style.position === 'fixed' || scrolls(node, style)) found.push(node)
    }
  }
  return found
}

function overlaps(a: DOMRect, b: DOMRect) {
  return !(a.bottom <= b.top || a.top >= b.bottom || a.right <= b.left || a.left >= b.right)
}

/**
 * The largest elements under the lens that an engine will actually filter.
 * Descend through anything that contains a scroller or fixed layer, or that is
 * too large for one filter surface. A scroller itself may be filtered.
 */
export function lensTargets(roots: Element[], lens: DOMRect, blockers: Element[]): Paintable[] {
  const ratio = window.devicePixelRatio || 1
  const found: Paintable[] = []
  const visit = (node: Element) => {
    const box = node.getBoundingClientRect()
    const empty = !box.width || !box.height
    if (!empty && !overlaps(box, lens)) return
    const holds = blockers.some((blocker) => blocker !== node && node.contains(blocker))
    const large = box.width * box.height * ratio * ratio * 1.44 > MAX_FILTER_AREA
    if (empty || holds || large) {
      for (const child of Array.from(node.children)) visit(child)
      return
    }
    if ('style' in node) found.push(node as Paintable)
  }
  roots.forEach(visit)
  return found
}

const gecko = () =>
  typeof CSS !== 'undefined' &&
  typeof CSS.supports === 'function' &&
  CSS.supports('-moz-appearance', 'none')

/**
 * The displacement scale in objectBoundingBox units and the per-channel gains
 * that give the same bend in CSS pixels on both axes for an element of this size.
 */
export function lensScale(width: number, height: number, isGecko = gecko()) {
  if (isGecko)
    return { scale: LENS_SHIFT / Math.sqrt((width * width + height * height) / 2), x: 1, y: 1 }
  const short = Math.min(width, height)
  return { scale: LENS_SHIFT / short, x: short / width, y: short / height }
}

// Multiple open overlays can sample the same source. Remove only the filter
// owned by the closing overlay and leave application-owned filters alone.
const sourceFilters = new WeakMap<Paintable, Set<string>>()

interface LensFilter {
  filter: SVGFilterElement
  image: SVGFEImageElement
  gain: SVGFEColorMatrixElement
  bend: SVGFEDisplacementMapElement
}

export function attachSourceLens(surface: HTMLElement, id: string, map: string) {
  const namespace = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(namespace, 'svg')
  svg.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none'
  svg.setAttribute('aria-hidden', 'true')
  surface.append(svg)
  const active = new Map<Paintable, LensFilter>()
  let blockers: Element[] | null = null
  let sequence = 0
  let frame = 0
  const primitive = <K extends keyof SVGElementTagNameMap>(
    tag: K,
    attributes: Record<string, string>,
  ) => {
    const node = document.createElementNS(namespace, tag) as SVGElementTagNameMap[K]
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value)
    return node
  }
  function detach(node: Paintable) {
    const state = active.get(node)
    if (!state) return
    const filters = sourceFilters.get(node)
    if (filters) {
      const previous = Array.from(filters).join(' ')
      filters.delete('url("#' + state.filter.id + '")')
      if (node.style.filter === previous) node.style.filter = Array.from(filters).join(' ')
      if (!filters.size) sourceFilters.delete(node)
    }
    state.filter.remove()
    active.delete(node)
  }
  function create(node: Paintable): LensFilter | undefined {
    const filters = sourceFilters.get(node) ?? new Set<string>()
    // Never stack onto a filter the application owns.
    if (
      filters.size
        ? node.style.filter !== Array.from(filters).join(' ')
        : node.style.filter || (getComputedStyle(node).filter || 'none') !== 'none'
    )
      return
    const filter = primitive('filter', {
      id: id + '-source-' + sequence++,
      'color-interpolation-filters': 'sRGB',
      primitiveUnits: 'objectBoundingBox',
    })
    // Neutral everywhere outside the small moving displacement image.
    const neutral = primitive('feFlood', { 'flood-color': 'rgb(50%,50%,50%)', result: 'neutral' })
    const image = primitive('feImage', { href: map, preserveAspectRatio: 'none', result: 'lens' })
    const offsets = primitive('feComposite', { in: 'lens', in2: 'neutral', operator: 'over' })
    const gain = primitive('feColorMatrix', { type: 'matrix', result: 'offsets' })
    const bend = primitive('feDisplacementMap', {
      in: 'SourceGraphic',
      in2: 'offsets',
      xChannelSelector: 'R',
      yChannelSelector: 'G',
    })
    const rim = primitive('feComposite', { in2: 'lens', operator: 'in', result: 'rim' })
    const rest = primitive('feComposite', { in: 'SourceGraphic', in2: 'lens', operator: 'out' })
    const combine = primitive('feComposite', {
      in2: 'rim',
      operator: 'arithmetic',
      k2: '1',
      k3: '1',
    })
    filter.append(neutral, image, offsets, gain, bend, rim, rest, combine)
    svg.append(filter)
    filters.add('url("#' + filter.id + '")')
    sourceFilters.set(node, filters)
    node.style.filter = Array.from(filters).join(' ')
    return { filter, image, gain, bend }
  }
  function update() {
    frame = 0
    const lens = (surface.parentElement ?? surface).getBoundingClientRect()
    const roots = lensSources(surface)
    blockers ??= filterBlockers(roots)
    const seen = new Set<Paintable>()
    for (const node of lensTargets(roots, lens, blockers)) {
      const state = active.get(node) ?? create(node)
      if (!state) continue
      active.set(node, state)
      seen.add(node)
      const box = node.getBoundingClientRect()
      state.image.setAttribute('x', String((lens.x - box.x) / box.width))
      state.image.setAttribute('y', String((lens.y - box.y) / box.height))
      state.image.setAttribute('width', String(lens.width / box.width))
      state.image.setAttribute('height', String(lens.height / box.height))
      const { scale, x, y } = lensScale(box.width, box.height)
      state.bend.setAttribute('scale', String(scale))
      state.gain.setAttribute(
        'values',
        `${x} 0 0 0 ${(1 - x) / 2} 0 ${y} 0 0 ${(1 - y) / 2} 0 0 1 0 0 0 0 0 1 0`,
      )
    }
    for (const node of Array.from(active.keys())) if (!seen.has(node)) detach(node)
  }
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }
  // Layout changes can start or stop a scroller; scrolling alone cannot.
  const relayout = () => {
    blockers = null
    schedule()
  }
  document.addEventListener('scroll', schedule, true)
  const observer = new ResizeObserver(relayout)
  observer.observe(surface.parentElement ?? surface)
  for (const node of lensSources(surface)) observer.observe(node)
  window.addEventListener('resize', relayout)
  document.addEventListener('animationend', relayout, true)
  document.addEventListener('transitionend', relayout, true)
  schedule()
  return () => {
    document.removeEventListener('scroll', schedule, true)
    window.removeEventListener('resize', relayout)
    document.removeEventListener('animationend', relayout, true)
    document.removeEventListener('transitionend', relayout, true)
    observer.disconnect()
    cancelAnimationFrame(frame)
    for (const node of Array.from(active.keys())) detach(node)
    svg.remove()
  }
}
