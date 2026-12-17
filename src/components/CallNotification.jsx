import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { UPCOMING } from '../data/bookings.js'
import videoIcon from '../assets/icons/video-white.svg'
import './CallNotification.css'

/*
  "Any page" call reminder in the top-right corner (C51 / C51b in the design).
  The mock data has no real clock, so it's shown with a URL flag:
    ?call=soon  → "Starts in 10 min"
    ?call=live  → "Live now"
*/
export default function CallNotification() {
  const [params] = useSearchParams()
  const [hidden, setHidden] = useState(false)
  const state = params.get('call')
  if (hidden || (state !== 'soon' && state !== 'live')) return null

  const call = UPCOMING[0]
  const live = state === 'live'
  const close = () => setHidden(true)

  return (
    <div className="call-notif" role="alert">
      <div className="call-notif__head">
        <span className="call-notif__avatar">{call.name[0]}</span>
        <div className="call-notif__text">
          <p className={`call-notif__eyebrow ${live ? 'call-notif__eyebrow--live' : ''}`}>
            {live && <span className="call-notif__dot" />}
            {live ? 'LIVE NOW' : 'STARTS IN 10 MIN'}
          </p>
          <p className="call-notif__title">
            {live ? `${call.firstName} is waiting — your call has started` : `Your call with ${call.firstName} is coming up`}
          </p>
          <p className="call-notif__meta">
            {call.name} · {call.type} · {call.duration} min
          </p>
        </div>
        <button type="button" className="call-notif__close" onClick={close} aria-label="Close">
          ✕
        </button>
      </div>
      <div className="call-notif__actions">
        <button type="button" className="d-btn" onClick={close}>
          {live ? 'Dismiss' : 'Remind me in 5 min'}
        </button>
        <button type="button" className={`d-btn ${live ? 'd-btn--danger' : 'd-btn--dark'}`} onClick={close}>
          <img src={videoIcon} alt="" width="14" height="14" />
          {live ? 'Join now' : 'Open lobby'}
        </button>
      </div>
    </div>
  )
}
