// FRIDAY | 18 | DECEMBER  /  2026
export default function DateRow({ day, date, month, year, tone = 'maroon' }) {
  return (
    <div className={`date-row ${tone}`}>
      <div className="dr-line">
        <span className="dr-side">{day}</span>
        <span className="dr-bar">|</span>
        <span className="dr-date">{date}</span>
        <span className="dr-bar">|</span>
        <span className="dr-side">{month}</span>
      </div>
      <div className="dr-year">{year}</div>
    </div>
  )
}
