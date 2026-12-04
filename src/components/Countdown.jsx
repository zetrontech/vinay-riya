import { Fragment, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RECEPTION_DATE } from '../data'

// Palace-arch countdown tiles (days : hours : min : sec) to the reception.
function Unit({ value, label }) {
  const text = String(value).padStart(2, '0')
  return (
    <div className="cd-unit">
      <b className="cd-num">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            initial={{ y: '-100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </b>
      <small>{label}</small>
    </div>
  )
}

export default function Countdown() {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const ms = Math.max(0, RECEPTION_DATE.getTime() - now)
  const units = [
    [Math.floor(ms / 864e5), 'Days'],
    [Math.floor(ms / 36e5) % 24, 'Hours'],
    [Math.floor(ms / 6e4) % 60, 'Mins'],
    [Math.floor(ms / 1e3) % 60, 'Secs'],
  ]
  return (
    <div className="countdown">
      <p className="cd-label">Countdown</p>
      <p className="cd-sub">to our big day</p>
      {ms > 0 ? (
        <div className="cd-units" role="timer" aria-label={units.map(([v, l]) => `${v} ${l}`).join(' ')}>
          {units.map(([v, l], i) => (
            <Fragment key={l}>
              {i > 0 && <span className="cd-colon" aria-hidden="true">:</span>}
              <Unit value={v} label={l} />
            </Fragment>
          ))}
        </div>
      ) : (
        <p className="cd-done">Today is the day!</p>
      )}
    </div>
  )
}
