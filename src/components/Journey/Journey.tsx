import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cx } from '../../utils/cx'
import { hueClass, type Hue } from '../../utils/hue'
import './Journey.css'

export interface JourneyStep {
  label: ReactNode
  /** Who or what is at this step, under the label. */
  detail?: ReactNode
  /** The step's colour once reached. @default 'blue' */
  hue?: Hue
}

export interface JourneyProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  steps: JourneyStep[]
  /** Index of the step in progress. Earlier steps are done; `steps.length` means all done. */
  current: number
  /** Colour of the current step instead of its own, for example coral when it was sent back. */
  currentHue?: Hue
  /** Dots and lines only, for a row in a list. Needs an `aria-label`. @default false */
  compact?: boolean
  /** `auto` stacks the steps vertically when the line is narrower than 420px. @default 'auto' */
  orientation?: 'auto' | 'horizontal' | 'vertical'
}

/**
 * Where something is in a fixed sequence of steps: done steps in their colour,
 * the current one as a ring, the rest grey. A form's route from the person who
 * writes it to the one who signs it last, an order's progress, an approval chain.
 */
export const Journey = forwardRef<HTMLElement, JourneyProps>(function Journey(
  { steps, current, currentHue, compact = false, orientation = 'auto', className, ...rest },
  ref,
) {
  const state = (i: number) => (i < current ? 'done' : i === current ? 'current' : 'next')
  const hue = (i: number) => (i === current && currentHue ? currentHue : (steps[i].hue ?? 'blue'))
  if (compact)
    return (
      <span ref={ref as never} role="img" className={cx('lk-journey-dots', className)} {...rest}>
        {steps.map((_, i) => (
          <span
            key={i}
            className={cx('lk-journey-dots__step', hueClass(hue(i)))}
            data-state={state(i)}
          >
            {i > 0 && <i className="lk-journey-dots__line" />}
            <i className="lk-journey-dots__dot" />
          </span>
        ))}
      </span>
    )
  return (
    <div ref={ref as never} className={cx('lk-journey', className)} {...rest}>
      <ol className="lk-journey__steps" data-orientation={orientation}>
        {steps.map((step, i) => (
          <li
            key={i}
            className={cx('lk-journey__step', hueClass(hue(i)))}
            data-state={state(i)}
            aria-current={i === current ? 'step' : undefined}
          >
            <span className="lk-journey__mark" aria-hidden="true" />
            <span className="lk-journey__label">{step.label}</span>
            {step.detail != null && <span className="lk-journey__detail">{step.detail}</span>}
          </li>
        ))}
      </ol>
    </div>
  )
})
