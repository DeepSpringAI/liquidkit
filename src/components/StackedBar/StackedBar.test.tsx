import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { StackedBar } from './StackedBar'

const segments = [
  { key: 'a', value: 3, hue: 'blue' as const, label: 'Started' },
  { key: 'b', value: 0, hue: 'amber' as const, label: 'Empty' },
  { key: 'c', value: 1, hue: 'teal' as const, label: 'Done' },
]

describe('StackedBar', () => {
  it('draws non-empty parts in proportion and names them', () => {
    const { container } = render(<StackedBar segments={segments} />)
    expect(screen.getByRole('img', { name: 'Started: 3, Done: 1' })).toBeInTheDocument()
    const parts = container.querySelectorAll<HTMLElement>('.lk-stackbar__part')
    expect(parts).toHaveLength(2)
    expect(parts[0].style.flexGrow).toBe('3')
  })

  it('turns parts into toggle buttons when selectable', () => {
    const onSelect = vi.fn()
    render(<StackedBar segments={segments} onSelect={onSelect} selected="c" />)
    fireEvent.click(screen.getByRole('button', { name: 'Started: 3' }))
    expect(onSelect).toHaveBeenCalledWith('a')
    expect(screen.getByRole('button', { name: 'Done: 1' })).toHaveAttribute('aria-pressed', 'true')
  })
})
