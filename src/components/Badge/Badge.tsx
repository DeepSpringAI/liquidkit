import { forwardRef } from 'react'
import type { HTMLAttributes } from 'react'
import { cx } from '../../utils/cx'
import { hueClass, type Hue } from '../../utils/hue'
import './Badge.css'

export type BadgeVariant = 'glass' | 'neutral' | 'accent' | 'success' | 'warning' | 'danger'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** @default 'glass' */
  variant?: BadgeVariant
  /** @default 'md' */
  size?: 'sm' | 'md'
  /** Leading status dot. */
  dot?: boolean
  /** A status hue (soft fill, ink text, dot in the hue). Overrides `variant`. */
  hue?: Hue
}

/** A small pill label / status chip. */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant = 'glass', size = 'md', dot = false, hue, className, children, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx(
        'lk-badge',
        hue ? 'lk-badge--hue' : `lk-badge--${variant}`,
        hueClass(hue),
        `lk-badge--${size}`,
        className,
      )}
      {...rest}
    >
      {dot && <span className="lk-badge__dot" aria-hidden="true" />}
      {children}
    </span>
  )
})
