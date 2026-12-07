import {
  forwardRef,
  useId,
  type ForwardedRef,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react'
import { cx } from '../../utils/cx'
import './ChoiceTiles.css'

export interface ChoiceTile<T extends string | number> {
  value: T
  /** Large text on the tile, for example "3". */
  label: ReactNode
  /** Smaller words under it, for example "Meets expectations". */
  detail?: ReactNode
  /** Accessible name when the label and detail alone are not enough. */
  'aria-label'?: string
  /** Tooltip, for example the full wording behind a short detail. */
  title?: string
}

export interface ChoiceTilesProps<T extends string | number> extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> {
  options: ChoiceTile<T>[]
  value?: T
  onChange?: (value: T) => void
  /** `md`: compact 54 x 44 tiles in a row beside their question; `lg` fills a phone screen, two to a row. @default 'md' */
  size?: 'md' | 'lg'
  disabled?: boolean
  /** Radio group name. Generated when omitted. */
  name?: string
}

/**
 * One answer from a few, as large tiles: a rating scale, a choice of plan.
 * Native radios underneath, so arrow keys, forms and screen readers work.
 */
function ChoiceTilesInner<T extends string | number>(
  {
    options,
    value,
    onChange,
    size = 'md',
    disabled,
    name,
    className,
    ...rest
  }: ChoiceTilesProps<T>,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const auto = useId()
  return (
    <div
      ref={ref}
      role="radiogroup"
      className={cx('lk-choices', `lk-choices--${size}`, className)}
      {...rest}
    >
      {options.map((option) => (
        <label
          key={String(option.value)}
          className="lk-choices__tile"
          title={option.title}
          data-selected={value === option.value || undefined}
        >
          <input
            type="radio"
            name={name ?? auto}
            checked={value === option.value}
            disabled={disabled}
            aria-label={option['aria-label']}
            onChange={() => onChange?.(option.value)}
          />
          <span className="lk-choices__label">{option.label}</span>
          {option.detail != null && <span className="lk-choices__detail">{option.detail}</span>}
        </label>
      ))}
    </div>
  )
}

export const ChoiceTiles = forwardRef(ChoiceTilesInner) as <T extends string | number>(
  props: ChoiceTilesProps<T> & { ref?: Ref<HTMLDivElement> },
) => ReactElement
