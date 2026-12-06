import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { EmptyState } from './EmptyState'

const art = <svg data-testid="art" viewBox="0 0 10 10" />

describe('EmptyState', () => {
  it('announces the title and description politely', () => {
    render(<EmptyState title="Nothing here yet" description="It will appear once connected." />)
    const status = screen.getByRole('status')
    expect(status).toHaveTextContent('Nothing here yet')
    expect(status).toHaveTextContent('It will appear once connected.')
    expect(screen.getByRole('heading', { level: 2, name: 'Nothing here yet' })).toBeInTheDocument()
  })

  it('shows the artwork on a glass disc, hidden from screen readers', () => {
    const { container } = render(<EmptyState title="Empty" illustration={art} />)
    const holder = container.querySelector('.lk-empty__art')
    expect(holder).toHaveAttribute('aria-hidden', 'true')
    expect(
      holder?.querySelector('.lk-empty__disc .lk-empty__glyph > [data-testid="art"]'),
    ).not.toBeNull()
  })

  it('leaves the artwork out at the compact size', () => {
    render(<EmptyState size="sm" title="No matches" illustration={art} />)
    expect(screen.queryByTestId('art')).toBeNull()
    expect(screen.getByRole('status')).toHaveClass('lk-empty--sm')
  })

  it('renders actions and the requested heading level', () => {
    render(
      <EmptyState
        title="No dashboards"
        headingLevel={3}
        actions={<button type="button">Create</button>}
      />,
    )
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('No dashboards')
    expect(screen.getByRole('button', { name: 'Create' })).toBeInTheDocument()
  })
})
