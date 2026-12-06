import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { LiquidGlass } from '../../core/LiquidGlass'
import { cx } from '../../utils/cx'
import './EmptyState.css'

export type EmptyStateSize = 'sm' | 'lg'

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** What is missing, in a few words. */
  title: ReactNode
  /** One or two sentences: what will appear here, or what to do next. */
  description?: ReactNode
  /**
   * Artwork shown on a glass disc above the title, such as an SVG drawn in
   * `currentColor` and `var(--lk-accent)` so it follows the theme. Decorative:
   * it is hidden from screen readers. Shown only at size `lg`.
   */
  illustration?: ReactNode
  /** Buttons or links under the description. */
  actions?: ReactNode
  /**
   * `lg` fills an empty page: illustration, larger title, centred in the space.
   * `sm` is a quiet line or two for an empty list or a search with no results.
   * @default 'lg'
   */
  size?: EmptyStateSize
  /** Heading level of the title. @default 2 */
  headingLevel?: 2 | 3 | 4
}

/**
 * The page or list that has nothing to show yet: what is missing, why, and what
 * will appear, instead of a bare sentence. Announced politely to screen readers.
 */
export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(
  { title, description, illustration, actions, size = 'lg', headingLevel = 2, className, ...rest },
  ref,
) {
  const Heading = `h${headingLevel}` as const
  return (
    <div
      ref={ref}
      role="status"
      className={cx('lk-empty', `lk-empty--${size}`, className)}
      {...rest}
    >
      {size === 'lg' && illustration && (
        <div className="lk-empty__art" aria-hidden="true">
          <span className="lk-empty__halo" />
          <LiquidGlass pill elevation={1} sheen={false} className="lk-empty__disc">
            <span className="lk-empty__glyph">{illustration}</span>
          </LiquidGlass>
        </div>
      )}
      <Heading className="lk-empty__title">{title}</Heading>
      {description && <p className="lk-empty__description">{description}</p>}
      {actions && <div className="lk-empty__actions">{actions}</div>}
    </div>
  )
})
