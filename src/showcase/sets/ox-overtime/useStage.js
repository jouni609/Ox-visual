import { useEffect, useRef } from 'react'

export default function useStage(setup, cap = 2) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const quiet = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0, view = null, start = 0, alive = true, size = ''
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }
    const tick = (now) => {
      if (!alive) return
      if (!start) start = now
      view.draw((now - start) / 1000)
      raf = requestAnimationFrame(tick)
    }
    const build = () => {
      const w = el.clientWidth, h = el.clientHeight
      const dpr = Math.min(cap, window.devicePixelRatio || 1)
      const key = `${w}|${h}|${dpr}`
      if (!w || !h || key === size) return
      size = key
      stop()
      view?.dispose?.()
      el.width = Math.round(w * dpr)
      el.height = Math.round(h * dpr)
      view = setup(el, w, h, dpr)
      start = 0
      view.draw(0)
      if (!quiet.matches && !view.still) raf = requestAnimationFrame(tick)
    }
    const toggle = () => {
      stop()
      if (!view) return
      start = 0
      view.draw(0)
      if (!quiet.matches && !view.still) raf = requestAnimationFrame(tick)
    }
    const ro = new ResizeObserver(build)
    ro.observe(el)
    build()
    quiet.addEventListener('change', toggle)
    return () => {
      alive = false
      stop()
      ro.disconnect()
      quiet.removeEventListener('change', toggle)
      view?.dispose?.()
    }
  }, [setup, cap])
  return ref
}
