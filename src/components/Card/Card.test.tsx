import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Card } from './Card'

describe('Card', () => {
  it('provides a contact shadow and respects explicit elevation', () => {
    const { rerender } = render(<Card data-testid="card" />)
    expect(screen.getByTestId('card')).toHaveAttribute('data-elevation', '1')
    rerender(<Card data-testid="card" elevation={0} />)
    expect(screen.getByTestId('card')).toHaveAttribute('data-elevation', '0')
  })

  it('positions the interactive highlight and forwards pointer events', () => {
    const onPointerMove = vi.fn()
    render(<Card data-testid="card" interactive onPointerMove={onPointerMove} />)
    const card = screen.getByTestId('card')
    fireEvent.pointerMove(card, { pointerType: 'mouse', clientX: 36, clientY: 18 })
    expect(card.style.getPropertyValue('--lk-glass-light-x')).toBe('36px')
    expect(card.style.getPropertyValue('--lk-glass-light-y')).toBe('18px')
    expect(onPointerMove).toHaveBeenCalledTimes(1)
  })
})
