import videoIcon from '../../../assets/icons/video-sm.svg'
import phoneIcon from '../../../assets/icons/phone-sm.svg'
import calendarIcon from '../../../assets/icons/calendar-sm.svg'
import clockIcon from '../../../assets/icons/clock.svg'
import clockAmber from '../../../assets/icons/clock-amber.svg'
import caretIcon from '../../../assets/icons/caret-right.svg'
import { rupees } from '../../../data/bookings.js'

// One call request waiting for a reply ("Needs your response").
export default function RequestCard({ request: r, onView, onAccept, onDecline }) {
  return (
    <article className="request d-card">
      <div className="request__top">
        <span className="letter-avatar">{r.name[0]}</span>
        <div className="request__who">
          <p className="request__name">
            {r.name}
            <span className="request__type">
              <img src={r.type === 'Video' ? videoIcon : phoneIcon} alt="" width="14" height="14" />
              {r.type} · {r.duration} min
            </span>
          </p>
          <p className="request__handle">
            {r.handle} · {r.note}
          </p>
        </div>
        <div className="request__price">
          <p>{rupees(r.price)}</p>
          <span className="d-chip d-chip--amber">
            <img src={clockAmber} alt="" width="12" height="12" />
            Respond in {r.respondIn}
          </span>
        </div>
      </div>

      <p className="request__when">
        <img src={calendarIcon} alt="" width="14" height="14" />
        {r.day}, Oct {r.date} · {r.time}
      </p>
      {r.conflict && (
        <p className="request__conflict">
          <img src={clockIcon} alt="" width="12" height="12" />
          {r.conflict}
        </p>
      )}

      <div className="request__actions">
        <button type="button" className="link-btn" onClick={onView}>
          View details
          <img src={caretIcon} alt="" width="12" height="12" />
        </button>
        <button type="button" className="d-btn" onClick={onDecline}>
          Decline
        </button>
        <button type="button" className="d-btn d-btn--dark" onClick={onAccept}>
          Accept
        </button>
      </div>
    </article>
  )
}
