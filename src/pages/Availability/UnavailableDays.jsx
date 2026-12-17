import { useState } from 'react'
import { monthShort } from '../../data/bookings.js'
import AddDaysOffModal from './AddDaysOffModal.jsx'

// Right-column card listing days off, with the "Add unavailable days" popup (C27).
export default function UnavailableDays({ daysOff, setDaysOff }) {
  const [adding, setAdding] = useState(false)

  function add(range) {
    setDaysOff([...daysOff, { id: String(Date.now()), ...range }].sort((a, b) => a.from - b.from))
    setAdding(false)
  }

  return (
    <section className="d-card avail-card">
      <h2 className="avail-card__title">Unavailable days</h2>
      <p className="avail-card__text">No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>

      {daysOff.map((d) => (
        <div className="day-off" key={d.id}>
          <div className="day-off__date">
            <span className="day-off__month">{monthShort(d.from).toUpperCase()}</span>
            <span className="day-off__days">
              {d.from.getDate()}
              {d.to > d.from && `–${d.to.getDate()}`}
            </span>
          </div>
          <div className="day-off__text">
            <span className="day-off__note">{d.note || 'Unavailable'}</span>
            <span className="day-off__sub">Unavailable all day</span>
          </div>
          <button
            type="button"
            className="day-off__remove"
            onClick={() => setDaysOff(daysOff.filter((x) => x.id !== d.id))}
            aria-label="Remove"
          >
            ✕
          </button>
        </div>
      ))}

      <button type="button" className="d-btn" onClick={() => setAdding(true)}>
        Add unavailable days
      </button>

      {adding && <AddDaysOffModal daysOff={daysOff} onAdd={add} onClose={() => setAdding(false)} />}
    </section>
  )
}
