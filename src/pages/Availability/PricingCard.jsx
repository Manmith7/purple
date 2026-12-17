import { useState } from 'react'
import { PRICES } from '../../data/bookings.js'

// Pricing tab: one price per call type (the design only shows the tab, so this is kept minimal).
export default function PricingCard() {
  const [prices, setPrices] = useState(Object.fromEntries(PRICES.map((p) => [p.id, p.price])))

  return (
    <section className="d-card avail-card pricing">
      <div className="avail-card__head">
        <h2 className="avail-card__title avail-card__title--lg">Call prices</h2>
        <p className="weekly__intro">What fans pay for a 1:1 call. Brand calls are free to book — you talk terms on the call.</p>
      </div>
      {PRICES.map((p) => (
        <label className="pricing__row" key={p.id}>
          <span className="pricing__name">
            {p.label}
            <span className="pricing__duration">{p.duration}</span>
          </span>
          <span className="pricing__input">
            ₹
            <input
              type="number"
              min="0"
              step="50"
              value={prices[p.id]}
              onChange={(e) => setPrices({ ...prices, [p.id]: e.target.value })}
            />
          </span>
        </label>
      ))}
    </section>
  )
}
