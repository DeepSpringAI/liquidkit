// A scrolling toolbar samples marked content in its own scope. A detached
// overlay samples the application surface behind it, never its own controls.
export function lensSources(surface: HTMLElement): HTMLElement[] {
  const scope = surface.closest('[data-lk-lens-scope]')
  if (scope) return Array.from(scope.querySelectorAll<HTMLElement>('[data-lk-lens-source]'))
  return Array.from(
    surface.ownerDocument.querySelectorAll<HTMLElement>('[data-lk-lens-backdrop]'),
  ).filter((node) => !node.contains(surface) && !surface.contains(node))
}

// Multiple open overlays can sample the same source. Remove only the filter
// owned by the closing overlay and leave application-owned filters alone.
const sourceFilters = new WeakMap<HTMLElement, Set<string>>()

export function attachSourceLens(surface: HTMLElement, id: string, map: string) {
  const namespace = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(namespace, 'svg')
  svg.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none'
  svg.setAttribute('aria-hidden', 'true')
  surface.append(svg)
  const active = new Map<HTMLElement, { filter: SVGFilterElement; image: SVGFEImageElement }>()
  let sequence = 0
  let frame = 0
  function detach(node: HTMLElement) {
    const state = active.get(node)
    if (!state) return
    const filters = sourceFilters.get(node)
    if (filters) {
      const previous = Array.from(filters).join(' ')
      filters.delete('url("#' + state.filter.id + '")')
      if (node.style.filter === previous) node.style.filter = Array.from(filters).join(' ')
      if (!filters.size) sourceFilters.delete(node)
    }
    state.filter.remove()
    active.delete(node)
  }
  function update() {
    frame = 0
    const bar = (surface.parentElement ?? surface).getBoundingClientRect()
    const seen = new Set<HTMLElement>()
    for (const node of lensSources(surface)) {
      const box = node.getBoundingClientRect()
      if (
        box.bottom <= bar.top ||
        box.top >= bar.bottom ||
        box.right <= bar.left ||
        box.left >= bar.right
      )
        continue
      let state = active.get(node)
      if (!state) {
        const filters = sourceFilters.get(node) ?? new Set<string>()
        if (
          filters.size
            ? node.style.filter !== Array.from(filters).join(' ')
            : node.style.filter || getComputedStyle(node).filter !== 'none'
        )
          continue
        const filter = document.createElementNS(namespace, 'filter')
        filter.id = id + '-source-' + sequence++
        filter.setAttribute('color-interpolation-filters', 'sRGB')
        filter.setAttribute('primitiveUnits', 'userSpaceOnUse')
        // Neutral everywhere outside the small moving displacement image.
        const flood = document.createElementNS(namespace, 'feFlood')
        flood.setAttribute('flood-color', 'rgb(50%,50%,50%)')
        flood.setAttribute('result', 'neutral')
        const image = document.createElementNS(namespace, 'feImage')
        image.setAttribute('href', map)
        image.setAttribute('preserveAspectRatio', 'none')
        image.setAttribute('result', 'lens')
        const composite = document.createElementNS(namespace, 'feComposite')
        composite.setAttribute('in', 'lens')
        composite.setAttribute('in2', 'neutral')
        composite.setAttribute('operator', 'over')
        const bend = document.createElementNS(namespace, 'feDisplacementMap')
        composite.setAttribute('result', 'offsets')
        bend.setAttribute('in', 'SourceGraphic')
        bend.setAttribute('in2', 'offsets')
        bend.setAttribute('scale', '22')
        bend.setAttribute('xChannelSelector', 'R')
        bend.setAttribute('yChannelSelector', 'G')
        const rim = document.createElementNS(namespace, 'feComposite')
        rim.setAttribute('in2', 'lens')
        rim.setAttribute('operator', 'in')
        rim.setAttribute('result', 'rim')
        const rest = document.createElementNS(namespace, 'feComposite')
        rest.setAttribute('in', 'SourceGraphic')
        rest.setAttribute('in2', 'lens')
        rest.setAttribute('operator', 'out')
        const combine = document.createElementNS(namespace, 'feComposite')
        combine.setAttribute('in2', 'rim')
        combine.setAttribute('operator', 'arithmetic')
        combine.setAttribute('k2', '1')
        combine.setAttribute('k3', '1')
        filter.append(flood, image, composite, bend, rim, rest, combine)
        svg.append(filter)
        filters.add('url("#' + filter.id + '")')
        sourceFilters.set(node, filters)
        node.style.filter = Array.from(filters).join(' ')
        state = { filter, image }
        active.set(node, state)
      }
      seen.add(node)
      state.image.setAttribute('x', String(bar.x - box.x))
      state.image.setAttribute('y', String(bar.y - box.y))
      state.image.setAttribute('width', String(bar.width))
      state.image.setAttribute('height', String(bar.height))
    }
    for (const node of active.keys()) if (!seen.has(node)) detach(node)
  }
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }
  document.addEventListener('scroll', schedule, true)
  const observer = new ResizeObserver(schedule)
  observer.observe(surface.parentElement ?? surface)
  for (const node of lensSources(surface)) observer.observe(node)
  window.addEventListener('resize', schedule)
  document.addEventListener('animationend', schedule, true)
  schedule()
  return () => {
    document.removeEventListener('scroll', schedule, true)
    window.removeEventListener('resize', schedule)
    document.removeEventListener('animationend', schedule, true)
    observer.disconnect()
    cancelAnimationFrame(frame)
    for (const node of active.keys()) detach(node)
    svg.remove()
  }
}
