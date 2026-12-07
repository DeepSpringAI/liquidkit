/** The status hues in tokens.css: one colour per meaning, the same in every palette. */
export type Hue = 'blue' | 'amber' | 'purple' | 'teal' | 'coral' | 'gray'

/** The class that sets --lk-h, --lk-h-soft and --lk-h-ink for a hue. */
export const hueClass = (hue?: Hue) => (hue ? `lk-hue-${hue}` : undefined)
