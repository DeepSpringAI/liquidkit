import { useEffect, useId, useRef, useState } from 'react'
import { attachSourceLens } from './sourceLens'

// Red and green encode the direction to sample the backdrop. Blue blends the
// narrow lens into the frosted center. Generate once per size, never on scroll.
function roundedLensMap(
  width: number,
  height: number,
  cornerRadius: number,
  neutralOutside: boolean,
) {
  const scale = Math.min(1, 900 / width, 300 / height)
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(width * scale))
  canvas.height = Math.max(1, Math.round(height * scale))
  const context = canvas.getContext('2d')
  if (!context) return ''
  const pixels = context.createImageData(canvas.width, canvas.height)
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
      pixels.data[offset] = 128 - 126 * Math.sign(px) * nx * edge * edge
      pixels.data[offset + 1] = 128 - 126 * Math.sign(py) * ny * edge * edge
      pixels.data[offset + 2] = 255 * Math.min(1, edge * 2.5)
      pixels.data[offset + 3] = neutralOutside ? pixels.data[offset + 2] : 255
    }
  }
  context.putImageData(pixels, 0, 0)
  return canvas.toDataURL()
}

export function EdgeLens({ radius, frost }: { radius: number; frost: string }) {
  const id = 'lk-edge-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const surface = useRef<HTMLSpanElement>(null)
  const [map, setMap] = useState('')
  const [sourceMode, setSourceMode] = useState(false)
  useEffect(() => {
    const node = surface.current
    if (!node || !window.ResizeObserver) return
    const chromium = /Chrome\/|Chromium\//.test(navigator.userAgent)
    const webkit =
      !chromium && /AppleWebKit/.test(navigator.userAgent) && !!node.closest('[data-lk-lens-scope]')
    if (!chromium && !webkit) return
    setSourceMode(webkit)
    const preferences = window.matchMedia(
      '(prefers-reduced-transparency: reduce), (prefers-contrast: more), (prefers-reduced-motion: reduce)',
    )
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (!preferences.matches && width > 0 && height > 0)
        setMap(roundedLensMap(width, height, radius, webkit))
    })
    const sync = () => {
      observer.disconnect()
      setMap('')
      if (!preferences.matches) observer.observe(node.parentElement ?? node)
    }
    sync()
    preferences.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      preferences.removeEventListener('change', sync)
    }
  }, [radius])
  useEffect(() => {
    if (sourceMode && map && surface.current) return attachSourceLens(surface.current, id, map)
  }, [sourceMode, id, map])
  const filter = map && !sourceMode ? 'url(#' + id + ')' : frost
  return (
    <span
      ref={surface}
      aria-hidden="true"
      className="lk-glass__refraction"
      style={
        sourceMode && map
          ? { inset: 5, backdropFilter: frost, WebkitBackdropFilter: frost }
          : { backdropFilter: filter, WebkitBackdropFilter: filter }
      }
    >
      {map && !sourceMode && (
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
              <feDisplacementMap
                in="SourceGraphic"
                in2="map"
                scale="22"
                xChannelSelector="R"
                yChannelSelector="G"
                result="bent"
              />
              <feColorMatrix
                in="map"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0"
                result="rim"
              />
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="7"
                edgeMode="duplicate"
                result="frost"
              />
              <feComposite in="frost" in2="rim" operator="out" result="center" />
              <feComposite in="bent" in2="rim" operator="in" result="edge" />
              <feComposite in="edge" in2="center" operator="arithmetic" k2="1" k3="1" />
            </filter>
          </defs>
        </svg>
      )}
    </span>
  )
}
