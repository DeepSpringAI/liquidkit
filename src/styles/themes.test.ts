import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { themePresets } from '../index'

/**
 * Every theme, light and dark, must be comfortable to read: on a cheap phone, in
 * sunlight, for a whole working day. These floors are WCAG 2.2 contrast ratios
 * (AA is 4.5 for normal text), measured against both page surfaces
 * (`--lk-bg` and `--lk-bg-elev`). Translucent text colours are composited onto
 * the surface first, as the browser does.
 *
 * A palette that cannot meet them is wrong in the kit, not in the app using it:
 * fix the palette here. Added 6 December 2026 after Glacier light shipped with
 * 3.4:1 secondary text and a saturated cyan page.
 */
const TEXT_FLOORS: Record<string, number> = {
  fg: 12,
  'fg-muted': 6,
  'fg-subtle': 4.5, // used for captions, chart labels and placeholders: still text
  'accent-ink': 4.5, // links, selected labels (the accent itself in named palettes)
  success: 4.5, // badges and stat-tile deltas render these as text
  warning: 4.5,
  danger: 4.5,
}
const BUTTON_TEXT_FLOOR = 4.5 // --lk-accent-fg on --lk-accent
/**
 * The default theme is the palette of the evaluation sketches Saeed approved.
 * Saeed, 7 December 2026: "the sketch looks better. i want you make them jsut
 * like that. everything." Later that night he approved raising the faint
 * captions and link text to 4.5:1 and keeping two sketch values below the
 * floors: light secondary text (5.42:1) and white on the dark accent (3.16:1,
 * the chosen score tile). The default theme is held to those ratios so nothing
 * drops further. Increased contrast (a11y.css) raises muted text to the body
 * colour. The named palettes keep the full floors.
 */
const DEFAULT_FLOORS: Record<'light' | 'dark', Record<string, number>> = {
  light: { 'fg-muted': 5.4 },
  dark: { button: 3.15 },
}
/** OKLCH chroma of the page background: above this a page reads as a colour wash. */
const MAX_BG_CHROMA = { light: 0.016, dark: 0.045 }
/**
 * Light glass cards must read as lighter, near-white sheets on the page, as in
 * the default theme (1.08:1, chroma 0.005). Palette-tinted cards on a page of
 * the same hue blended into it (Amber 1.02, Glacier 1.02).
 */
const LIGHT_CARD = { minLift: 1.06, maxChroma: 0.012 }
/**
 * Saeed, 7 December 2026: on a light page "the open button is so white that no
 * one would see it" and the cards could not be seen either (card 1.08:1, a glass
 * button on a card 1.03:1, both edged in white). The iOS answer, with no
 * outline: a card is a whiter sheet that lifts off the grey page, and a glass
 * button darkens its tint a touch and deepens its shadow on light content.
 */
const LIGHT_SURFACES = { cardLift: 1.1, buttonOnCard: 1.04 }

type Decls = Record<string, string>
type Rgba = [number, number, number, number]

const STYLES = __dirname
const read = (file: string) =>
  readFileSync(join(STYLES, file), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')

/** Flat `selector { decls }` blocks; an `@media` wrapper is kept as a selector prefix. */
function blocks(css: string): { selector: string; decls: Decls }[] {
  const out: { selector: string; decls: Decls }[] = []
  const stack: string[] = []
  let buf = ''
  for (const ch of css) {
    if (ch === '{') {
      stack.push(buf.trim().replace(/\s+/g, ' '))
      buf = ''
    } else if (ch === '}') {
      const selector = stack.pop() ?? ''
      if (buf.includes(':') && !selector.startsWith('@')) {
        const decls: Decls = {}
        for (const d of buf.split(';')) {
          const i = d.indexOf(':')
          if (i > 0) decls[d.slice(0, i).trim()] = d.slice(i + 1).trim()
        }
        const media = stack.filter((s) => s.startsWith('@')).join(' ')
        out.push({ selector: media ? `${media} ${selector}` : selector, decls })
      }
      buf = ''
    } else buf += ch
  }
  return out
}

const pick = (file: string, selector: string): Decls =>
  Object.assign(
    {},
    ...blocks(read(file))
      .filter((b) => b.selector === selector)
      .map((b) => b.decls),
  )

const LIGHT_ROOT = [':root', ":root, [data-theme='light']"]
const light = (file: string): Decls => Object.assign({}, ...LIGHT_ROOT.map((s) => pick(file, s)))
const osDark = (file: string): Decls =>
  blocks(read(file)).find((b) => b.selector.startsWith('@media (prefers-color-scheme: dark)'))
    ?.decls ?? {}
// Source order matters: system.css loads after tokens.css, and its `:root` block
// has the same specificity as tokens.css's [data-theme='dark'], so it wins.
const baseLight = (): Decls => ({ ...light('tokens.css'), ...light('system.css') })
const baseDark = (): Decls => ({
  ...light('tokens.css'),
  ...pick('tokens.css', "[data-theme='dark']"),
  ...light('system.css'),
  ...pick('system.css', "[data-theme='dark']"),
})

/** Every palette and mode, resolved the way the cascade resolves `data-theme` + `data-palette`. */
function themes(): { name: string; mode: 'light' | 'dark'; tokens: Decls }[] {
  const list: { name: string; mode: 'light' | 'dark'; tokens: Decls }[] = [
    { name: 'default', mode: 'light', tokens: baseLight() },
    { name: 'default', mode: 'dark', tokens: baseDark() },
  ]
  for (const { name } of themePresets) {
    list.push({
      name,
      mode: 'light',
      tokens: {
        ...baseLight(),
        ...pick('themes.css', '[data-palette]'),
        ...pick('themes.css', `[data-palette='${name}']`),
      },
    })
    list.push({
      name,
      mode: 'dark',
      tokens: {
        ...baseDark(),
        ...pick('themes.css', '[data-palette]'),
        ...pick('themes.css', `[data-palette='${name}']`),
        ...pick('themes.css', `[data-theme='dark'][data-palette='${name}']`),
      },
    })
  }
  return list
}

function parse(value: string | undefined): Rgba {
  if (!value) throw new Error('missing colour')
  const v = value.trim()
  if (/^#[0-9a-f]{6}$/i.test(v))
    return [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16)).concat(1) as Rgba
  const m = v.match(/^rgba?\(([^)]+)\)$/)
  if (!m) throw new Error(`unsupported colour ${v}`)
  const [r, g, b, a = 1] = m[1].split(',').map(Number)
  return [r, g, b, a]
}
const over = (c: Rgba, bg: Rgba): Rgba =>
  [0, 1, 2].map((i) => c[i] * c[3] + bg[i] * (1 - c[3])).concat(1) as Rgba
const linear = (v: number) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const luminance = (c: Rgba) => 0.2126 * linear(c[0]) + 0.7152 * linear(c[1]) + 0.0722 * linear(c[2])
const contrast = (a: Rgba, b: Rgba) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
function chroma(c: Rgba): number {
  const [r, g, b] = [linear(c[0]), linear(c[1]), linear(c[2])]
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  return Math.hypot(
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  )
}

describe('theme readability', () => {
  for (const { name, mode, tokens } of themes()) {
    const raw = (k: string): string | undefined => {
      const v = tokens[`--lk-${k}`]
      const ref = v?.match(/^var\(--lk-([a-z-]+)\)$/)
      return ref ? raw(ref[1]) : v
    }
    const t = (k: string) => parse(raw(k))
    describe(`${name} ${mode}`, () => {
      it('keeps every text colour above its contrast floor on both surfaces', () => {
        for (const [token, base] of Object.entries(TEXT_FLOORS)) {
          const floor = (name === 'default' && DEFAULT_FLOORS[mode][token]) || base
          for (const surface of ['bg', 'bg-elev']) {
            const ratio = contrast(over(t(token), t(surface)), t(surface))
            expect(+ratio.toFixed(2), `--lk-${token} on --lk-${surface}`).toBeGreaterThanOrEqual(
              floor,
            )
          }
        }
      })

      it('keeps button text readable on the accent', () => {
        expect(+contrast(t('accent-fg'), t('accent')).toFixed(2)).toBeGreaterThanOrEqual(
          (name === 'default' && DEFAULT_FLOORS[mode].button) || BUTTON_TEXT_FLOOR,
        )
      })

      it('keeps the page background close to neutral', () => {
        expect(+chroma(t('bg')).toFixed(3)).toBeLessThanOrEqual(MAX_BG_CHROMA[mode])
      })

      if (mode === 'light') {
        it('lets cards and buttons be seen on the page', () => {
          const card = over(t('card-tint'), t('bg'))
          expect(+contrast(card, t('bg')).toFixed(2), 'card lift').toBeGreaterThanOrEqual(
            LIGHT_SURFACES.cardLift,
          )
          // A glass button keeps its material; a slightly darker tint and a deeper
          // shadow separate it from the white card, as on iOS.
          expect(
            +contrast(over(t('control-tint'), card), card).toFixed(2),
            'button tint on a card',
          ).toBeGreaterThanOrEqual(LIGHT_SURFACES.buttonOnCard)
          expect(tokens['--lk-control-shadow'], 'button shadow').not.toBe(tokens['--lk-shadow-1'])
        })

        it('keeps glass cards white enough to stand off the page', () => {
          for (const token of ['glass-tint', 'glass-tint-strong']) {
            const card = over(t(token), t('bg'))
            expect(
              +contrast(card, t('bg')).toFixed(3),
              `--lk-${token} lift`,
            ).toBeGreaterThanOrEqual(LIGHT_CARD.minLift)
            expect(+chroma(card).toFixed(3), `--lk-${token} chroma`).toBeLessThanOrEqual(
              LIGHT_CARD.maxChroma,
            )
          }
        })
      }
    })
  }
})

describe('OS dark mode', () => {
  // A page with no data-theme follows the OS through @media blocks. They must
  // resolve to the same colours as an explicit data-theme="dark", or an OS-dark
  // page mixes light and dark values (for example white text on a light accent).
  it('resolves to the same colours as data-theme="dark"', () => {
    const viaMedia: Decls = {
      ...light('tokens.css'),
      ...osDark('tokens.css'),
      ...light('system.css'),
      ...osDark('system.css'),
    }
    const explicit = baseDark()
    for (const token of Object.keys(explicit)) {
      if (!/^--lk-(bg|fg|accent|success|warning|danger)/.test(token)) continue
      expect(viaMedia[token], token).toBe(explicit[token])
    }
  })
})
