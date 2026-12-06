import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const styles = (name: string) => readFileSync(join(__dirname, name), 'utf8')

function keyframes(css: string, name: string) {
  const start = css.indexOf(`@keyframes ${name} {`)
  expect(start).toBeGreaterThanOrEqual(0)
  let depth = 0
  for (let i = css.indexOf('{', start); i < css.length; i++) {
    if (css[i] === '{') depth++
    if (css[i] === '}' && --depth === 0) return css.slice(start, i + 1)
  }
  throw new Error(`unterminated @keyframes ${name}`)
}

// Opacity below 1 makes an element a backdrop root: a glass surface fading its
// own opacity cannot blur what is behind it until the fade ends.
describe('glass entrances', () => {
  it('move the surface without fading it', () => {
    expect(keyframes(styles('base.css'), 'lk-pop')).not.toContain('opacity')
    expect(keyframes(styles('motion.css'), 'lk-spring-in')).not.toContain('opacity')
  })

  it('fade the layers of every surface that uses them', () => {
    const base = styles('base.css')
    for (const surface of [
      '.lk-modal__panel',
      '.lk-popover__panel',
      '.lk-menu__panel',
      '.lk-select__menu',
      '.lk-spring-in',
    ])
      expect(base).toContain(surface)
    expect(base).toMatch(/> \*\s*\{\s*animation-name: lk-fade;/)
  })
})
