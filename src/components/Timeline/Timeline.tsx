import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cx } from '../../utils/cx'
import { hueClass, type Hue } from '../../utils/hue'
import './Timeline.css'

export interface TimelineItem {
  id?: string | number
  /** What happened, for example "Omar Said signed and sent it". */
  title: ReactNode
  /** When, already formatted. */
  time?: ReactNode
  /** Dot colour. @default 'gray' */
  hue?: Hue
}

export interface TimelineProps extends Omit<HTMLAttributes<HTMLOListElement>, 'children'> {
  items: TimelineItem[]
  /** Join the dots with a line, for one thing's history; leave it off for a feed. @default true */
  connected?: boolean
}

/** Who did what, in order: one line per event with a coloured dot and its time. */
export const Timeline = forwardRef<HTMLOListElement, TimelineProps>(function Timeline(
  { items, connected = true, className, ...rest },
  ref,
) {
  return (
    <ol
      ref={ref}
      className={cx('lk-timeline', connected && 'lk-timeline--connected', className)}
      {...rest}
    >
      {items.map((item, i) => (
        <li key={item.id ?? i} className={cx('lk-timeline__item', hueClass(item.hue ?? 'gray'))}>
          <span className="lk-timeline__dot" aria-hidden="true" />
          <span className="lk-timeline__body">
            <span className="lk-timeline__title">{item.title}</span>
            {item.time != null && <span className="lk-timeline__time">{item.time}</span>}
          </span>
        </li>
      ))}
    </ol>
  )
})
