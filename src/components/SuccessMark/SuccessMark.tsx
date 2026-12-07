import { forwardRef, type HTMLAttributes } from 'react'
import { cx } from '../../utils/cx'
import { hueClass, type Hue } from '../../utils/hue'
import './SuccessMark.css'

export interface SuccessMarkProps extends HTMLAttributes<HTMLSpanElement> {
  /** Diameter in px. @default 88 */
  size?: number
  /** @default 'teal' */
  hue?: Hue
}

/**
 * A check mark that draws itself once, for the moment something is sent or
 * signed. Decorative: say what happened in text beside it.
 */
export const SuccessMark = forwardRef<HTMLSpanElement, SuccessMarkProps>(function SuccessMark(
  { size = 88, hue = 'teal', className, style, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={cx('lk-success-mark', hueClass(hue), className)}
      style={{ width: size, height: size, ...style }}
      {...rest}
    >
      <svg viewBox="0 0 96 96" width={size} height={size}>
        <circle className="lk-success-mark__disc" cx="48" cy="48" r="44" />
        <path className="lk-success-mark__check" d="M29 49.5 l12.5 12.5 l26 -27" />
      </svg>
    </span>
  )
})
