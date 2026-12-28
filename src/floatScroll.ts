// v-float-scroll: a table's scroll box gets floating scrollbars over it — a thin grey thumb (like the
// page's), thicker on hover or drag — instead of the native ones, whose gutter showed as a white
// strip beside the header. For every scrolling table. The vertical bar runs under a sticky header
// (when there is one).
// The bars are placed in the box's parent (made relative when it's static), by offsets: the page
// is zoomed (html { zoom }), so client rects aren't used for sizes.
import type { Directive } from 'vue'

type State = {
  v: HTMLDivElement
  h: HTMLDivElement
  ro: ResizeObserver
  mo: MutationObserver
  update: () => void
  onScroll: () => void
}
const states = new WeakMap<HTMLElement, State>()
const MIN = 32
const zoom = () => Number(getComputedStyle(document.documentElement).zoom) || 1

function bar(axis: 'v' | 'h') {
  const b = document.createElement('div')
  b.className = `fs-bar fs-${axis}`
  const t = document.createElement('div')
  t.className = 'fs-thumb'
  b.appendChild(t)
  return b
}

function mount(el: HTMLElement) {
  el.classList.add('fs-host')
  const parent = el.parentElement
  if (!parent) return
  if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative'
  const v = bar('v')
  const h = bar('h')
  parent.append(v, h)

  // A header that stays on top while the rows scroll: the vertical bar starts under it.
  const headH = () => {
    const th = el.querySelector('thead th')
    return th && getComputedStyle(th).position === 'sticky' ? (el.querySelector('thead') as HTMLElement).offsetHeight : 0
  }
  const geom = () => {
    const { scrollTop: st, scrollLeft: sl, scrollHeight: sh, clientHeight: ch, scrollWidth: sw, clientWidth: cw } = el
    const head = headH()
    const vTrack = Math.max(0, ch - head - 8)
    const hTrack = Math.max(0, cw - 16)
    return {
      head,
      vOn: sh > ch + 1 && vTrack >= MIN,
      hOn: sw > cw + 1 && hTrack >= MIN,
      vTrack,
      hTrack,
      vThumb: Math.max(MIN, (ch / sh) * vTrack),
      hThumb: Math.max(MIN, (cw / sw) * hTrack),
      st,
      sl: Math.abs(sl), // RTL: scrollLeft runs from 0 down to minus the range
      sh,
      ch,
      sw,
      cw,
    }
  }
  const rtl = () => getComputedStyle(el).direction === 'rtl'
  function update() {
    const g = geom()
    const x0 = el.offsetLeft
    const y0 = el.offsetTop
    v.style.display = g.vOn ? '' : 'none'
    h.style.display = g.hOn ? '' : 'none'
    if (g.vOn) {
      v.style.top = `${y0 + g.head + 4}px`
      v.style.height = `${g.vTrack}px`
      // At the box's inline end: the left in RTL.
      v.style.left = rtl() ? `${x0 + 2}px` : `${x0 + el.offsetWidth - 12}px`
      const t = v.firstElementChild as HTMLElement
      t.style.height = `${g.vThumb}px`
      t.style.transform = `translateY(${(g.st / (g.sh - g.ch)) * (g.vTrack - g.vThumb)}px)`
    }
    if (g.hOn) {
      h.style.top = `${y0 + el.offsetHeight - 12}px`
      h.style.left = `${x0 + 8}px`
      h.style.width = `${g.hTrack}px`
      const t = h.firstElementChild as HTMLElement
      t.style.width = `${g.hThumb}px`
      const pos = (g.sl / (g.sw - g.cw)) * (g.hTrack - g.hThumb)
      // RTL: the thumb starts at the right.
      t.style.transform = `translateX(${rtl() ? g.hTrack - g.hThumb - pos : pos}px)`
    }
  }

  function drag(axis: 'v' | 'h', e: PointerEvent) {
    const g = geom()
    const ratio = axis === 'v' ? (g.sh - g.ch) / (g.vTrack - g.vThumb) : (g.sw - g.cw) / (g.hTrack - g.hThumb)
    e.preventDefault()
    const z = zoom()
    const start = axis === 'v' ? e.clientY : e.clientX
    const from = axis === 'v' ? el.scrollTop : el.scrollLeft
    const b = axis === 'v' ? v : h
    b.classList.add('on')
    const move = (ev: PointerEvent) => {
      const d = ((axis === 'v' ? ev.clientY : ev.clientX) - start) / z
      if (axis === 'v') el.scrollTop = from + d * ratio
      else el.scrollLeft = from + d * ratio
    }
    const up = () => {
      b.classList.remove('on')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }
  ;(v.firstElementChild as HTMLElement).addEventListener('pointerdown', (e) => drag('v', e))
  ;(h.firstElementChild as HTMLElement).addEventListener('pointerdown', (e) => drag('h', e))
  // A click on the track (not the thumb) pages toward it.
  v.addEventListener('mousedown', (e) => {
    if (e.target !== v) return
    const t = (v.firstElementChild as HTMLElement).getBoundingClientRect()
    el.scrollBy({ top: (e.clientY < t.top ? -1 : 1) * el.clientHeight * 0.9, behavior: 'smooth' })
  })
  h.addEventListener('mousedown', (e) => {
    if (e.target !== h) return
    const t = (h.firstElementChild as HTMLElement).getBoundingClientRect()
    el.scrollBy({ left: (e.clientX < t.left ? -1 : 1) * el.clientWidth * 0.9, behavior: 'smooth' })
  })

  const onScroll = () => update()
  el.addEventListener('scroll', onScroll, { passive: true })
  const ro = new ResizeObserver(update)
  ro.observe(el)
  if (el.firstElementChild) ro.observe(el.firstElementChild)
  // Rows added or removed (filters, expanding a group): the content's size changes.
  const mo = new MutationObserver(() => requestAnimationFrame(update))
  mo.observe(el, { childList: true, subtree: true })
  window.addEventListener('resize', update)
  states.set(el, { v, h, ro, mo, update, onScroll })
  requestAnimationFrame(update)
}

export const vFloatScroll: Directive<HTMLElement> = {
  mounted: mount,
  updated(el) {
    states.get(el)?.update()
  },
  beforeUnmount(el) {
    const s = states.get(el)
    if (!s) return
    s.ro.disconnect()
    s.mo.disconnect()
    el.removeEventListener('scroll', s.onScroll)
    window.removeEventListener('resize', s.update)
    s.v.remove()
    s.h.remove()
    states.delete(el)
  },
}
