import { useEffect, useRef } from 'react'

// A content block on the cream paper: gold corner pattern on top, a faint palace
// in the background and side decorations that drift slowly as you scroll.
export default function Panel({ side = 'left', children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = (innerHeight - r.top) / (innerHeight + r.height) // 0 → 1 while on screen
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(3))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])
  return (
    <section className={`panel panel-${side}`} ref={ref}>
      <span className="pn-castle" aria-hidden="true" />
      <span className="pn-pavilion" aria-hidden="true" />
      <span className="pn-roses" aria-hidden="true" />
      <img className="pn-pattern" src="/images/pattern.webp" alt="" />
      <div className="pn-body">{children}</div>
    </section>
  )
}
