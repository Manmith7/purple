import { useEffect } from 'react'
import { rupees } from '../../../data/bookings.js'
import videoIcon from '../../../assets/icons/video-row.svg'
import phoneIcon from '../../../assets/icons/phone-row.svg'
import calendarIcon from '../../../assets/icons/calendar-sm.svg'
import walletIcon from '../../../assets/icons/wallet-sm.svg'
import clockAmber from '../../../assets/icons/clock-amber.svg'

// Right-hand side panel with the full request (C23).
export default function RequestPanel({ request: r, onClose, onAccept, onDecline }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const rows = [
    { icon: r.type === 'Video' ? videoIcon : phoneIcon, label: 'Call', value: `${r.type} call · ${r.duration} min` },
    {
      icon: calendarIcon,
      label: 'When',
      value: `${r.day}, Oct ${r.date} · ${r.time} IST`,
      note: r.conflict?.replace(' · ', ' — '),
    },
    {
      icon: walletIcon,
      label: 'Payment',
      value: `${rupees(r.price)} paid`,
      note: `Held safely until you accept. Refunded to ${r.firstName} automatically if you decline.`,
    },
  ]

  return (
    <div className="panel-scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="panel" role="dialog" aria-modal="true" aria-label={`${r.name}’s request`}>
        <div className="panel__head">
          <span className="panel__avatar">{r.name[0]}</span>
          <div className="panel__who">
            <h2 className="panel__name">{r.name}</h2>
            <p className="panel__handle">
              {r.handle} · Fan since {r.fanSince}
            </p>
            <div className="panel__chips">
              <span className="d-chip">{r.note}</span>
              <span className="d-chip d-chip--amber">
                <img src={clockAmber} alt="" width="12" height="12" />
                Respond in {r.respondIn}
              </span>
            </div>
          </div>
          <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="panel__rows">
          {rows.map((row) => (
            <div className="panel__row" key={row.label}>
              <span className="panel__icon">
                <img src={row.icon} alt="" width="16" height="16" />
              </span>
              <div>
                <p className="panel__label">{row.label}</p>
                <p className="panel__value">{row.value}</p>
                {row.note && <p className="panel__note">{row.note}</p>}
              </div>
            </div>
          ))}
        </div>

        <div className="panel__message">
          <p className="panel__message-title">Message from {r.firstName}</p>
          <p className="panel__quote">“{r.message}”</p>
        </div>

        <div className="panel__footer">
          <button type="button" className="d-btn d-btn--lg d-btn--danger-outline" onClick={onDecline}>
            Decline
          </button>
          <button type="button" className="d-btn d-btn--lg d-btn--dark" onClick={onAccept}>
            Accept
          </button>
        </div>
      </aside>
    </div>
  )
}
