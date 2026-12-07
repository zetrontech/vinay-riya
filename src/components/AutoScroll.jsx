import { useEffect, useState } from 'react'

// Guests didn't realise the card scrolls ("there is only a song"), so after opening
// the page moves by itself: a glide to the next page, then a slow reading pace.
// A tap (or scratching) only pauses it; once the guest scrolls by hand it hands over.
const START_DELAY = 1500 // after "Open"
const GLIDE_MS = 3200 // hero → Ceremony Info
const GLIDE_HOLD = 2000 // rest there before reading on
const TAP_PAUSE = 3500
const SCRATCH_HOLD = 5000 // wait once at the scratch card
const SPEED = 0.17 // card widths per second (about 66px/s on a phone)

const SCROLL_KEYS = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']

export default function AutoScroll() {
  const [hint, setHint] = useState(true)

  useEffect(() => {
    const onScroll = () => setHint(window.scrollY < window.innerHeight)
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let last = performance.now()
    let resumeAt = last + START_DELAY
    let pos = 0
    let expected = null // where we last put the page; null after a pause
    let ramp = 0
    let glide = null
    let glided = false
    let waitedAtScratch = false
    let touchY = 0

    const stop = () => {
      cancelAnimationFrame(raf)
      removers.forEach((off) => off())
    }

    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(now - last, 50) / 1000
      last = now
      if (now < resumeAt) {
        expected = null
        ramp = 0
        glide = null
        return
      }

      const y = window.scrollY
      if (expected === null) pos = y
      else if (Math.abs(y - expected) > 30) return stop() // the guest moved the page
      const max = document.documentElement.scrollHeight - window.innerHeight

      if (!glided) {
        const next = document.querySelector('.panel')
        const to = Math.min(max, next ? next.getBoundingClientRect().top + y : window.innerHeight)
        if (!glide) glide = { from: pos, start: now }
        const t = Math.min(1, (now - glide.start) / GLIDE_MS)
        pos = glide.from + Math.max(0, to - glide.from) * (0.5 - Math.cos(Math.PI * t) / 2)
        if (t === 1) {
          glided = true
          resumeAt = now + GLIDE_HOLD
        }
      } else {
        ramp = Math.min(1, ramp + dt / 1.2)
        const width = document.querySelector('.card')?.clientWidth || 390
        pos = Math.min(max, pos + width * SPEED * ramp * dt)

        const box = !waitedAtScratch && document.querySelector('.scratch:not(.revealed) .scratch-box')
        if (box) {
          const r = box.getBoundingClientRect()
          if (r.top + r.height / 2 <= window.innerHeight * 0.55) {
            waitedAtScratch = true
            resumeAt = now + SCRATCH_HOLD
          }
        }
      }

      window.scrollTo(0, pos)
      expected = pos
      if (glided && pos >= max - 1) stop()
    }

    const hold = () => {
      resumeAt = Infinity
      expected = null
    }
    const release = () => {
      resumeAt = performance.now() + TAP_PAUSE
    }

    const removers = []
    const on = (type, fn) => {
      addEventListener(type, fn, { passive: true })
      removers.push(() => removeEventListener(type, fn))
    }
    on('touchstart', (e) => {
      touchY = e.touches[0].clientY
      hold()
    })
    on('touchmove', (e) => {
      const scratching = e.target.closest?.('.scratch-box')
      if (!scratching && Math.abs(e.touches[0].clientY - touchY) > 12) stop()
    })
    on('touchend', release)
    on('touchcancel', release)
    on('mousedown', hold)
    on('mouseup', release)
    on('wheel', stop)
    on('keydown', (e) => SCROLL_KEYS.includes(e.key) && stop())

    raf = requestAnimationFrame(tick)
    return stop
  }, [])

  const nextPage = () => document.querySelector('.panel')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <button className={'scroll-hint' + (hint ? '' : ' gone')} onClick={nextPage} tabIndex={hint ? 0 : -1}>
      <span>Scroll down</span>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 5l6 6 6-6M6 13l6 6 6-6" />
      </svg>
    </button>
  )
}
