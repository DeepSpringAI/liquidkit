import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Journey } from './Journey'

const steps = [
  { label: 'Team lead', detail: 'Omar', hue: 'blue' as const },
  { label: 'Employee', hue: 'amber' as const },
  { label: 'Complete', hue: 'teal' as const },
]

describe('Journey', () => {
  it('marks done, current and later steps', () => {
    const { container } = render(<Journey steps={steps} current={1} />)
    const items = container.querySelectorAll('li')
    expect([...items].map((li) => li.dataset.state)).toEqual(['done', 'current', 'next'])
    expect(items[1]).toHaveAttribute('aria-current', 'step')
    expect(items[0]).toHaveClass('lk-hue-blue')
    expect(screen.getByText('Omar')).toBeInTheDocument()
  })

  it('colours the current step with currentHue', () => {
    const { container } = render(<Journey steps={steps} current={0} currentHue="coral" />)
    expect(container.querySelector('li')).toHaveClass('lk-hue-coral')
  })

  it('shows every step done past the end', () => {
    const { container } = render(<Journey steps={steps} current={3} />)
    expect([...container.querySelectorAll('li')].every((li) => li.dataset.state === 'done')).toBe(
      true,
    )
  })

  it('renders compact dots as one labelled image', () => {
    render(<Journey compact steps={steps} current={2} aria-label="With the service lead" />)
    expect(screen.getByRole('img', { name: 'With the service lead' })).toBeInTheDocument()
  })
})
