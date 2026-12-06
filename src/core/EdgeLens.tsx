import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { attachSourceLens, lensSources } from './sourceLens'

/**
 * The frost in the middle of an optical surface. Chromium blurs its backdrop
 * by this inside the lens filter; Safari and Firefox apply the same blur with
 * CSS so the glass looks the same in every browser.
 */
export const LENS_BLUR = 7
const LENS_FROST = `blur(${LENS_BLUR}px)`

interface LensMap {
  /** Red and green: displacement. Outside Chromium, alpha marks the rim. */
  map: string
  /**
   * Where the surface is frosted, in alpha only. Chromium's filter and the CSS
   * mask in Safari and Firefox both read it. Colour channels are unsafe for
   * weights: Chrome converts filter images to a wide-gamut display's colour
   * space, which turned a zero blue rim weight into about 15% and let the
   * sharp page show through the frost.
   */
  mask: string
}

// Red and green encode the direction to sample the backdrop; the mask blends the
// narrow lens into the frosted center. Generate once per size, never on scroll.
export function roundedLensMap(
  width: number,
  height: number,
  cornerRadius: number,
  neutralOutside: boolean,
): LensMap | null {
  const scale = Math.min(1, 900 / width, 300 / height)
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(width * scale))
  canvas.height = Math.max(1, Math.round(height * scale))
  const context = canvas.getContext('2d')
  if (!context) return null
  const pixels = context.createImageData(canvas.width, canvas.height)
  const frost = context.createImageData(canvas.width, canvas.height)
  const radius = Math.min(cornerRadius, width / 2, height / 2)
  const rim = Math.min(12, height / 3, width / 3)
  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      const px = ((x + 0.5) / canvas.width - 0.5) * width
      const py = ((y + 0.5) / canvas.height - 0.5) * height
      const dx = Math.abs(px) - width / 2 + radius
      const dy = Math.abs(py) - height / 2 + radius
      const length = Math.hypot(Math.max(dx, 0), Math.max(dy, 0))
      const depth = radius - length - Math.min(0, Math.max(dx, dy))
      const edge = neutralOutside && depth < 0 ? 0 : Math.max(0, Math.min(1, 1 - depth / rim))
      const nx = length ? Math.max(dx, 0) / length : Number(dx >= dy)
      const ny = length ? Math.max(dy, 0) / length : Number(dy > dx)
      const offset = (y * canvas.width + x) * 4
      const lens = 255 * Math.min(1, edge * 2.5)
      pixels.data[offset] = 128 - 126 * Math.sign(px) * nx * edge * edge
      pixels.data[offset + 1] = 128 - 126 * Math.sign(py) * ny * edge * edge
      pixels.data[offset + 2] = lens
      pixels.data[offset + 3] = neutralOutside ? lens : 255
      frost.data[offset + 3] = 255 - lens
    }
  }
  context.putImageData(pixels, 0, 0)
  const map = canvas.toDataURL()
  context.putImageData(frost, 0, 0)
  return { map, mask: canvas.toDataURL() }
}

export function EdgeLens({ radius, frost }: { radius: number; frost: string }) {
  const id = 'lk-edge-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const surface = useRef<HTMLSpanElement>(null)
  const [lens, setLens] = useState<LensMap | null>(null)
  const [sourceMode, setSourceMode] = useState(false)
  // The lens frost replaces the material frost unless the person asked for
  // less transparency, more contrast or less motion.
  const [optical, setOptical] = useState(false)
  useEffect(() => {
    const node = surface.current
    if (!node || !window.ResizeObserver) return
    const chromium = /Chrome\/|Chromium\//.test(navigator.userAgent)
    const useSource = !chromium && lensSources(node).length > 0
    setSourceMode(useSource)
    const preferences = window.matchMedia(
      '(prefers-reduced-transparency: reduce), (prefers-contrast: more), (prefers-reduced-motion: reduce)',
    )
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (!preferences.matches && width > 0 && height > 0)
        setLens(roundedLensMap(width, height, radius, useSource))
    })
    const sync = () => {
      observer.disconnect()
      setLens(null)
      setOptical(!preferences.matches)
      if (!preferences.matches && (chromium || useSource))
        observer.observe(node.parentElement ?? node)
    }
    sync()
    preferences.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      preferences.removeEventListener('change', sync)
    }
  }, [radius])
  const map = lens?.map ?? ''
  useEffect(() => {
    if (sourceMode && map && surface.current) return attachSourceLens(surface.current, id, map)
  }, [sourceMode, id, map])
  let style: CSSProperties
  if (map && !sourceMode) {
    const filter = 'url(#' + id + ')'
    style = { backdropFilter: filter, WebkitBackdropFilter: filter }
  } else if (sourceMode && lens) {
    // The bent content shows through the rim; frost fades in exactly where
    // Chromium's filter fades from the lens to its blurred center.
    const mask = 'url("' + lens.mask + '")'
    style = {
      backdropFilter: LENS_FROST,
      WebkitBackdropFilter: LENS_FROST,
      maskImage: mask,
      WebkitMaskImage: mask,
      maskSize: '100% 100%',
      WebkitMaskSize: '100% 100%',
    }
  } else {
    const blur = optical && frost !== 'none' ? LENS_FROST : frost
    style = { backdropFilter: blur, WebkitBackdropFilter: blur }
  }
  return (
    <span ref={surface} aria-hidden="true" className="lk-glass__refraction" style={style}>
      {lens && !sourceMode && (
        <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
          <defs>
            <filter
              id={id}
              x="0%"
              y="0%"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
            >
              <feImage href={map} preserveAspectRatio="none" result="map" />
              {/* Weights come from alpha: a display-gamut conversion of the
                  image can shift its colour channels, but never its alpha. */}
              <feImage href={lens.mask} preserveAspectRatio="none" result="frostMask" />
              <feDisplacementMap
                in="SourceGraphic"
                in2="map"
                scale="22"
                xChannelSelector="R"
                yChannelSelector="G"
                result="bent"
              />
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation={LENS_BLUR}
                edgeMode="duplicate"
                result="frost"
              />
              <feComposite in="frost" in2="frostMask" operator="in" result="center" />
              <feComposite in="bent" in2="frostMask" operator="out" result="edge" />
              <feComposite in="edge" in2="center" operator="arithmetic" k2="1" k3="1" />
            </filter>
          </defs>
        </svg>
      )}
    </span>
  )
}
