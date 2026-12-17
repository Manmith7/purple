import { useState } from 'react'
import { BOOKING_RULES } from '../../data/bookings.js'

const recommended = Object.fromEntries(BOOKING_RULES.map((r) => [r.id, r.recommended]))

// "Booking rules" card: three small selects and a reset link.
export default function BookingRules() {
  const [rules, setRules] = useState(recommended)
  const isRecommended = BOOKING_RULES.every((r) => rules[r.id] === r.recommended)

  return (
    <section className="d-card avail-card">
      <h2 className="avail-card__title">Booking rules</h2>
      <p className="avail-card__text">Recommended settings — most creators keep these.</p>

      {BOOKING_RULES.map((r) => (
        <label className="rule" key={r.id}>
          <span className="rule__label">{r.label}</span>
          <select className="rule__select" value={rules[r.id]} onChange={(e) => setRules({ ...rules, [r.id]: e.target.value })}>
            {r.options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      ))}

      <button type="button" className="rule__reset" disabled={isRecommended} onClick={() => setRules(recommended)}>
        Reset to recommended
      </button>
    </section>
  )
}
