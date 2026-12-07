import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Timeline } from './Timeline'

describe('Timeline', () => {
  it('lists events in order with their times and hues', () => {
    const { container } = render(
      <Timeline
        items={[
          { title: 'Prepared', time: 'Fri' },
          { title: 'Signed', time: '09:19', hue: 'blue' },
        ]}
      />,
    )
    const items = screen.getAllByRole('listitem')
    expect(items.map((li) => li.textContent)).toEqual(['PreparedFri', 'Signed09:19'])
    expect(items[0]).toHaveClass('lk-hue-gray')
    expect(items[1]).toHaveClass('lk-hue-blue')
    expect(container.firstChild).toHaveClass('lk-timeline--connected')
  })

  it('leaves the line out for a feed', () => {
    const { container } = render(<Timeline connected={false} items={[{ title: 'A' }]} />)
    expect(container.firstChild).not.toHaveClass('lk-timeline--connected')
  })
})
