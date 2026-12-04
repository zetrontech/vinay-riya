import { venue } from '../data'

// December 2026 — 1st falls on a Tuesday; Monday-first grid like the template.
const DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
const OFFSET = 1
const LENGTH = 31
const MARKED = 18

function downloadIcs() {
  const loc = `${venue.name}, ${venue.address}`.replace(/,/g, '\\,')
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Vinay & Riya//Wedding//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:reception-20261218@vinay-riya',
    'DTSTAMP:20261204T000000Z',
    'DTSTART:20261218T071000Z',
    'DTEND:20261218T103000Z',
    'SUMMARY:Vinay & Riya — Wedding Reception',
    `LOCATION:${loc}`,
    'DESCRIPTION:Wedding reception of Vinay and Riya\\, 12:40 PM.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }))
  a.download = 'vinay-riya-reception.ics'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

const GCAL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' + encodeURIComponent('Vinay & Riya — Wedding Reception') +
  '&dates=20261218T071000Z/20261218T103000Z' +
  '&location=' + encodeURIComponent(`${venue.name}, ${venue.address}`)

export default function Calendar() {
  const cells = [...Array(OFFSET).fill(null), ...Array.from({ length: LENGTH }, (_, i) => i + 1)]
  const isApple = typeof navigator !== 'undefined' && /iPhone|iPad|Macintosh/.test(navigator.userAgent)
  return (
    <div className="calendar">
      <div className="cal-frame">
        <p className="cal-month">December 2026</p>
        <div className="cal-grid cal-head">
          {DAYS.map((d) => <span key={d}>{d}</span>)}
        </div>
        <div className="cal-grid cal-body">
          {cells.map((n, i) => (
            <span key={i} className={n === MARKED ? 'marked' : ''}>
              {n === MARKED ? (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 5.3 3 1.7-1.9 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" /></svg>
              ) : null}
              <em>{n ?? ''}</em>
            </span>
          ))}
        </div>
      </div>
      {isApple ? (
        <button className="add-cal" onClick={downloadIcs}>Add to Calendar</button>
      ) : (
        <a className="add-cal" href={GCAL} target="_blank" rel="noreferrer">Add to Calendar</a>
      )}
    </div>
  )
}
