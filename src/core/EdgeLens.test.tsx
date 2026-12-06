import { render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { EdgeLens, LENS_BLUR } from './EdgeLens'

const MATERIAL = 'blur(24px) saturate(1.8) brightness(1.1)'

function preferences(matches: boolean) {
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query: string) =>
      ({
        matches,
        media: query,
        addEventListener: () => {},
        removeEventListener: () => {},
      }) as unknown as MediaQueryList,
  )
}

afterEach(() => vi.restoreAllMocks())

describe('EdgeLens frost outside Chromium', () => {
  it('uses the same blur as the Chromium lens, without the material colour boost', () => {
    preferences(false)
    const { container } = render(<EdgeLens radius={20} frost={MATERIAL} />)
    const layer = container.querySelector('.lk-glass__refraction') as HTMLElement
    expect(layer.style.backdropFilter).toBe(`blur(${LENS_BLUR}px)`)
  })

  it('keeps the material frost when the person asks for less transparency or motion', () => {
    preferences(true)
    const { container } = render(<EdgeLens radius={20} frost={MATERIAL} />)
    const layer = container.querySelector('.lk-glass__refraction') as HTMLElement
    expect(layer.style.backdropFilter).toBe(MATERIAL)
  })

  it('stays off when the surface is off screen', () => {
    preferences(false)
    const { container } = render(<EdgeLens radius={20} frost="none" />)
    const layer = container.querySelector('.lk-glass__refraction') as HTMLElement
    expect(layer.style.backdropFilter).toBe('none')
  })
})
