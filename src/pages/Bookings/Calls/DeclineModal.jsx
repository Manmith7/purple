import { useState } from 'react'
import Modal from '../../../components/Modal.jsx'
import { rupees } from '../../../data/bookings.js'
import checkIcon from '../../../assets/icons/check-white.svg'
import walletIcon from '../../../assets/icons/wallet-sm.svg'

const REASONS = ['I’m not available then', 'Not something I offer', 'Fully booked this week', 'Other']

// "Decline Priya's request?" popup (C36).
export default function DeclineModal({ request: r, onClose, onDecline }) {
  const [reason, setReason] = useState(REASONS[0])
  const [message, setMessage] = useState('')
  const [sendLink, setSendLink] = useState(true)

  return (
    <Modal onClose={onClose} labelledBy="decline-title">
      <div className="modal__head">
        <div className="modal__titles">
          <h2 className="modal__title" id="decline-title">
            Decline {r.firstName}’s request?
          </h2>
          <p className="modal__subtitle">
            {r.day}, Oct {r.date} · {r.shortTime} · {r.type} · {r.duration} min · {rupees(r.price)}
          </p>
        </div>
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>

      <div className="decline__group">
        <p className="decline__label">Reason</p>
        <div className="decline__reasons">
          {REASONS.map((x) => (
            <button
              type="button"
              key={x}
              className={`reason ${reason === x ? 'reason--on' : ''}`}
              aria-pressed={reason === x}
              onClick={() => setReason(x)}
            >
              {x}
            </button>
          ))}
        </div>
      </div>

      <label className="decline__group">
        <span className="decline__label">
          Message for {r.firstName} <span className="decline__optional">(optional)</span>
        </span>
        <span className="decline__help">{r.firstName} will see this. A short note on why helps.</span>
        <span className="decline__box">
          <textarea
            value={message}
            maxLength={300}
            rows={3}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`e.g. “So sorry ${r.firstName}, I’m travelling that day — would love to chat another time!”`}
          />
          <span className="decline__count">{message.length} / 300</span>
        </span>
      </label>

      <button type="button" className="decline__check" onClick={() => setSendLink(!sendLink)} role="checkbox" aria-checked={sendLink}>
        <span className={`checkbox checkbox--sm ${sendLink ? 'checkbox--on' : ''}`}>
          {sendLink && <img src={checkIcon} alt="" width="12" height="12" />}
        </span>
        <span>
          <span className="decline__check-title">Send my booking link so {r.firstName} can pick another time</span>
          <span className="decline__check-text">They’ll see your open times for the next 30 days.</span>
        </span>
      </button>

      <p className="decline__info">
        <img src={walletIcon} alt="" width="14" height="14" />
        {r.firstName} gets {rupees(r.price)} back automatically. The slot opens up for others.
      </p>

      <div className="modal__footer">
        <button type="button" className="d-btn d-btn--lg" onClick={onClose}>
          Cancel
        </button>
        <button type="button" className="d-btn d-btn--lg d-btn--danger" onClick={onDecline}>
          Decline request
        </button>
      </div>
    </Modal>
  )
}
