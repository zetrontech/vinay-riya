import { useEffect, useState } from 'react'
import { RECEPTION_DATE } from '../data'

// "COUNTDOWN / 14 days 23 hours 21 min 47 sec" — same one-line style as the template.
export default function Countdown() {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const ms = Math.max(0, RECEPTION_DATE.getTime() - now)
  const d = Math.floor(ms / 864e5)
  const h = Math.floor(ms / 36e5) % 24
  const m = Math.floor(ms / 6e4) % 60
  const s = Math.floor(ms / 1e3) % 60
  return (
    <div className="countdown">
      <p className="cd-label">Countdown</p>
      <p className="cd-text" aria-live="off">
        {ms > 0 ? `${d} days ${h} hours ${m} min ${s} sec` : 'Today is the day!'}
      </p>
    </div>
  )
}
