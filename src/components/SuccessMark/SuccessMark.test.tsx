import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SuccessMark } from './SuccessMark'

describe('SuccessMark', () => {
  it('is decorative, sized and hued', () => {
    const { container } = render(<SuccessMark size={64} hue="blue" />)
    const mark = container.firstChild as HTMLElement
    expect(mark).toHaveAttribute('aria-hidden', 'true')
    expect(mark).toHaveClass('lk-hue-blue')
    expect(mark.querySelector('svg')).toHaveAttribute('width', '64')
  })
})
