import { useEffect, useRef, useState } from 'react'
import DateRow from './DateRow'

const PETALS = 26

// Client extra: the reception date sits under a gold-foil scratch panel.
export default function ScratchDate(props) {
  const canvas = useRef(null)
  const drawing = useRef(false)
  const last = useRef(null)
  const checks = useRef(0)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const c = canvas.current
    const paint = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      const r = c.getBoundingClientRect()
      if (!r.width) return
      c.width = Math.round(r.width * dpr)
      c.height = Math.round(r.height * dpr)
      const ctx = c.getContext('2d')
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const w = r.width, h = r.height
      const g = ctx.createLinearGradient(0, 0, w, h)
      g.addColorStop(0, '#b98a4e')
      g.addColorStop(0.28, '#ecd29b')
      g.addColorStop(0.5, '#c79a5c')
      g.addColorStop(0.72, '#f1dcaa')
      g.addColorStop(1, '#a9773f')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
      // fine foil grain
      for (let i = 0; i < w * h * 0.06; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,248,225,.18)' : 'rgba(110,70,30,.12)'
        ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1)
      }
      // inner gold border
      ctx.strokeStyle = 'rgba(100,14,27,.45)'
      ctx.lineWidth = 1
      ctx.strokeRect(6.5, 6.5, w - 13, h - 13)
      ctx.fillStyle = '#640e1b'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = `600 ${Math.round(w * 0.04)}px Baskervville, Baskerville, serif`
      ctx.letterSpacing = '2px'
      ctx.fillText('SCRATCH TO REVEAL THE DATE', w / 2, h / 2 - h * 0.12)
      ctx.font = `${Math.round(w * 0.075)}px serif`
      ctx.fillText('❦', w / 2, h / 2 + h * 0.17)
    }
    document.fonts?.ready.then(paint)
    paint()
  }, [])

  const point = (e) => {
    const r = canvas.current.getBoundingClientRect()
    return [e.clientX - r.left, e.clientY - r.top]
  }

  const clearedShare = () => {
    const c = canvas.current
    const ctx = c.getContext('2d')
    const { data } = ctx.getImageData(0, 0, c.width, c.height)
    let clear = 0, n = 0
    for (let i = 3; i < data.length; i += 4 * 24) { n++; if (data[i] < 40) clear++ }
    return clear / n
  }

  const scratch = (e) => {
    if (!drawing.current || revealed) return
    const ctx = canvas.current.getContext('2d')
    const [x, y] = point(e)
    const r = canvas.current.getBoundingClientRect().width * 0.09
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = r * 2
    ctx.beginPath()
    const [lx, ly] = last.current || [x, y]
    ctx.moveTo(lx, ly)
    ctx.lineTo(x, y)
    ctx.stroke()
    last.current = [x, y]
    if (++checks.current % 8 === 0 && clearedShare() > 0.5) {
      setRevealed(true)
      navigator.vibrate?.(40)
    }
  }

  const stop = () => {
    drawing.current = false
    last.current = null
    if (!revealed && clearedShare() > 0.5) setRevealed(true)
  }

  return (
    <div className={'scratch' + (revealed ? ' revealed' : '')}>
      <div className="scratch-box">
        <DateRow {...props} />
        <canvas
          ref={canvas}
          aria-label="Scratch to reveal the reception date"
          onPointerDown={(e) => {
            drawing.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            scratch(e)
          }}
          onPointerMove={scratch}
          onPointerUp={stop}
          onPointerCancel={stop}
        />
        {revealed && (
          <div className="petals" aria-hidden="true">
            {Array.from({ length: PETALS }, (_, i) => (
              <i key={i} style={{ '--x': `${(i * 37) % 100}%`, '--d': `${(i % 7) * 0.08}s`, '--r': `${(i * 53) % 360}deg`, '--s': 0.6 + ((i * 13) % 10) / 20 }} />
            ))}
          </div>
        )}
      </div>
      <p className="scratch-hint">{revealed ? 'Save the date ♡' : 'Scratch the golden card to reveal our date'}</p>
    </div>
  )
}
