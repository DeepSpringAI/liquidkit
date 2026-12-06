// WebKit supports displacement on the painted content itself. Limit the filter
// to explicitly marked content crossing a bar in the same scroll area.
export function attachSourceLens(surface: HTMLElement, id: string, map: string) {
  const scope = surface.closest('[data-lk-lens-scope]')
  if (!scope) return () => {}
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
    if (
      node.style.filter === 'url("#' + state.filter.id + '")' ||
      node.style.filter === 'url(#' + state.filter.id + ')'
    )
      node.style.removeProperty('filter')
    state.filter.remove()
    active.delete(node)
  }
  function update() {
    frame = 0
    const bar = (surface.parentElement ?? surface).getBoundingClientRect()
    const seen = new Set<HTMLElement>()
    for (const node of scope!.querySelectorAll<HTMLElement>('[data-lk-lens-source]')) {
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
        if (node.style.filter || getComputedStyle(node).filter !== 'none') continue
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
        node.style.filter = 'url(#' + filter.id + ')'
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
  observer.observe(scope)
  for (const node of scope.querySelectorAll('[data-lk-lens-source]')) observer.observe(node)
  schedule()
  return () => {
    document.removeEventListener('scroll', schedule, true)
    observer.disconnect()
    cancelAnimationFrame(frame)
    for (const node of active.keys()) detach(node)
    svg.remove()
  }
}
