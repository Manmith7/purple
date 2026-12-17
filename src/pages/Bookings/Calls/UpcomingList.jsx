import { useEffect, useState } from 'react'
import { rupees } from '../../../data/bookings.js'
import videoIcon from '../../../assets/icons/video-row.svg'
import phoneIcon from '../../../assets/icons/phone-row.svg'
import clockIcon from '../../../assets/icons/clock.svg'
import videoWhite from '../../../assets/icons/video-white.svg'

// Status / action on the right of today's call, depending on how close it is.
function TodayStatus({ state }) {
  if (state === 'live')
    return (
      <>
        <span className="call-status call-status--live">
          <span className="call-status__dot" />
          Live
        </span>
        <button type="button" className="d-btn d-btn--danger">
          <img src={videoWhite} alt="" width="14" height="14" />
          Join now
        </button>
      </>
    )
  if (state === 'soon')
    return (
      <>
        <span className="call-status call-status--soon">Starts in 8 min</span>
        <button type="button" className="d-btn d-btn--dark">
          <img src={videoWhite} alt="" width="14" height="14" />
          Join
        </button>
      </>
    )
  return (
    <span className="call-status">
      <img src={clockIcon} alt="" width="12" height="12" />
      Starts in 2h 15m
    </span>
  )
}

// "Upcoming" list with a date badge per call and a ⋯ menu (C49).
export default function UpcomingList({ calls, callState, onCancelAll }) {
  const [menuFor, setMenuFor] = useState(null)

  useEffect(() => {
    if (!menuFor) return
    const onDown = (e) => !e.target.closest('.more') && setMenuFor(null)
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [menuFor])

  return (
    <div className="upcoming d-card">
      {calls.map((c) => {
        const today = c.date === 5
        return (
          <div className="upcoming__row" key={c.id}>
            <div className={`date-badge ${today ? 'date-badge--today' : ''}`}>
              <span className="date-badge__day">{today ? 'TODAY' : c.day.toUpperCase()}</span>
              <span className="date-badge__num">{c.date}</span>
            </div>
            <span className="letter-avatar">{c.name[0]}</span>
            <div className="upcoming__info">
              <p className="upcoming__name">{c.name}</p>
              <p className="upcoming__meta">
                <img src={c.type === 'Video' ? videoIcon : phoneIcon} alt="" width="14" height="14" />
                {c.time} · {c.type} · {c.duration} min · {rupees(c.price)}
              </p>
            </div>
            {today ? (
              <TodayStatus state={callState} />
            ) : (
              <button type="button" className="d-btn">
                Details
              </button>
            )}
            <div className="more">
              <button
                type="button"
                className="more__button"
                onClick={() => setMenuFor(menuFor === c.id ? null : c.id)}
                aria-label={`More options for ${c.name}`}
                aria-expanded={menuFor === c.id}
              >
                ⋯
              </button>
              {menuFor === c.id && (
                <div className="more__menu" role="menu">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuFor(null)
                      onCancelAll()
                    }}
                  >
                    Cancel all upcoming calls
                  </button>
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
