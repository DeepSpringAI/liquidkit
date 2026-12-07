import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ChoiceTiles } from './ChoiceTiles'

const options = [1, 2, 3, 4].map((v) => ({ value: v, label: String(v), detail: `Level ${v}` }))

describe('ChoiceTiles', () => {
  it('is a radio group that reports the chosen value', () => {
    const onChange = vi.fn()
    render(<ChoiceTiles aria-label="Quality" options={options} value={2} onChange={onChange} />)
    expect(screen.getByRole('radiogroup', { name: 'Quality' })).toBeInTheDocument()
    const radios = screen.getAllByRole('radio')
    expect(radios).toHaveLength(4)
    expect(radios[1]).toBeChecked()
    fireEvent.click(screen.getByText('Level 4'))
    expect(onChange).toHaveBeenCalledWith(4)
  })

  it('marks the chosen tile and honours disabled', () => {
    const { container } = render(<ChoiceTiles options={options} value={3} disabled size="lg" />)
    expect(container.querySelector('[data-selected]')).toHaveTextContent('3')
    expect(container.firstChild).toHaveClass('lk-choices--lg')
    screen.getAllByRole('radio').forEach((r) => expect(r).toBeDisabled())
  })

  it('shows the full wording as a tooltip behind a short detail', () => {
    const short = [{ value: 1, label: '1', detail: 'Needs', title: 'Improvement needed' }]
    const { container } = render(<ChoiceTiles options={short} />)
    expect(container.querySelector('.lk-choices__tile')).toHaveAttribute(
      'title',
      'Improvement needed',
    )
  })
})
