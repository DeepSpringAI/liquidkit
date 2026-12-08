import { describe, it, expect } from 'vitest'
import { useRef } from 'react'
import { render, screen } from '@testing-library/react'
import { useAnchoredPosition } from './useAnchoredPosition'
import type { AnchorPlacement } from './useAnchoredPosition'

// jsdom lays nothing out, so give the anchor and panel fixed rects: an anchor
// from x=100 to x=300 and a panel 120 wide, in a 1000-wide viewport.
const rect = (left: number, top: number, width: number, height: number) => () =>
  new DOMRect(left, top, width, height)

function Positioned({ placement, rtl }: { placement: AnchorPlacement; rtl: boolean }) {
  const anchorRef = useRef<HTMLButtonElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)
  const style = useAnchoredPosition(anchorRef, panelRef, true, { placement })
  return (
    <div dir={rtl ? 'rtl' : 'ltr'} style={{ direction: rtl ? 'rtl' : 'ltr' }}>
      <button
        type="button"
        ref={(el) => {
          anchorRef.current = el
          if (el) el.getBoundingClientRect = rect(100, 400, 200, 40)
        }}
        style={{ direction: rtl ? 'rtl' : 'ltr' }}
      >
        anchor
      </button>
      <div
        data-testid="panel"
        ref={(el) => {
          panelRef.current = el
          if (el) el.getBoundingClientRect = rect(0, 0, 120, 80)
        }}
        style={style}
      />
    </div>
  )
}

const leftOf = (placement: AnchorPlacement, rtl: boolean) => {
  Object.defineProperty(document.documentElement, 'clientWidth', { value: 1000, configurable: true })
  Object.defineProperty(document.documentElement, 'clientHeight', { value: 800, configurable: true })
  const { unmount } = render(<Positioned placement={placement} rtl={rtl} />)
  const left = screen.getByTestId('panel').style.left
  unmount()
  return left
}

describe('useAnchoredPosition', () => {
  it('aligns start with the left edge in a left-to-right page', () => {
    expect(leftOf('top-start', false)).toBe('100px')
    expect(leftOf('bottom-end', false)).toBe('180px')
  })

  // Arabic (8 December 2026): the account menu opened against the sidebar's
  // left edge although the page reads from the right.
  it('aligns start with the right edge in a right-to-left page', () => {
    expect(leftOf('top-start', true)).toBe('180px')
    expect(leftOf('bottom-end', true)).toBe('100px')
  })
})
