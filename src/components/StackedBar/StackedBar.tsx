import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cx } from '../../utils/cx'
import { hueClass, type Hue } from '../../utils/hue'
import './StackedBar.css'

export interface StackedBarSegment {
  key: string
  value: number
  hue: Hue
  /** Spoken and shown on hover with the value, for example "With employees". */
  label: string
}

export interface StackedBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  segments: StackedBarSegment[]
  /** Make each segment a button, for example to filter a list by it. */
  onSelect?: (key: string) => void
  /** The segment currently chosen; the others dim. */
  selected?: string
  /** Bar height in px. @default 14 */
  size?: number
  /** Accessible name of the whole bar. */
  label?: ReactNode
}

/** Parts of a whole in one bar, coloured by meaning: how many are at each step. */
export const StackedBar = forwardRef<HTMLDivElement, StackedBarProps>(function StackedBar(
  { segments, onSelect, selected, size = 14, label, className, style, ...rest },
  ref,
) {
  const shown = segments.filter((s) => s.value > 0)
  return (
    <div
      ref={ref}
      role={onSelect ? 'group' : 'img'}
      aria-label={
        typeof label === 'string'
          ? label
          : shown.map((s) => `${s.label}: ${s.value}`).join(', ') || undefined
      }
      className={cx('lk-stackbar', selected && 'lk-stackbar--selected', className)}
      style={{ height: size, ...style }}
      {...rest}
    >
      {shown.map((s) => {
        const props = {
          className: cx('lk-stackbar__part', hueClass(s.hue)),
          style: { flexGrow: s.value },
          title: `${s.label}: ${s.value}`,
          'data-selected': selected === s.key || undefined,
        }
        return onSelect ? (
          <button
            key={s.key}
            type="button"
            {...props}
            aria-label={`${s.label}: ${s.value}`}
            aria-pressed={selected === s.key}
            onClick={() => onSelect(s.key)}
          />
        ) : (
          <span key={s.key} {...props} />
        )
      })}
    </div>
  )
})
