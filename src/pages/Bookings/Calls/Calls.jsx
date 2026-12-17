import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Toast from '../../../components/Toast.jsx'
import { REQUESTS, UPCOMING, STATS, rupees } from '../../../data/bookings.js'
import RequestCard from './RequestCard.jsx'
import UpcomingList from './UpcomingList.jsx'
import NextCallCard from './NextCallCard.jsx'
import RequestPanel from './RequestPanel.jsx'
import DeclineModal from './DeclineModal.jsx'
import calendarIcon from '../../../assets/icons/calendar-sm.svg'
import broadcastIcon from '../../../assets/icons/broadcast.svg'
import trendIcon from '../../../assets/icons/trend-up.svg'
import caretIcon from '../../../assets/icons/caret-right.svg'
import sparkleIcon from '../../../assets/icons/sparkle.svg'
import './Calls.css'

/*
  C1 — Bookings home once set up: requests to answer, upcoming calls and the next call.
  The time-based states of the next call come from the URL: ?call=soon or ?call=live.
*/
export default function Calls() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const callState = ['soon', 'live'].includes(params.get('call')) ? params.get('call') : 'later'

  const [requests, setRequests] = useState(REQUESTS)
  const [upcoming, setUpcoming] = useState(UPCOMING)
  const [openId, setOpenId] = useState(null) // request shown in the side panel
  const [declineId, setDeclineId] = useState(null) // request in the decline popup
  const [toast, setToast] = useState(null)

  const openRequest = requests.find((r) => r.id === openId)
  const declining = requests.find((r) => r.id === declineId)

  // Show a toast; `undo` puts the lists back the way they were.
  function notify(text, undo) {
    setToast({ id: Date.now(), text, undo })
  }

  function accept(request) {
    const before = { requests, upcoming }
    setRequests(requests.filter((r) => r.id !== request.id))
    setUpcoming([...upcoming, request].sort((a, b) => a.date - b.date))
    setOpenId(null)
    notify(`Call confirmed · ${request.firstName} will get a confirmation`, before)
  }

  function decline(request) {
    const before = { requests, upcoming }
    setRequests(requests.filter((r) => r.id !== request.id))
    setDeclineId(null)
    setOpenId(null)
    notify(`Request declined · ${request.firstName} is refunded ${rupees(request.price)}`, before)
  }

  function cancelAll() {
    const before = { requests, upcoming }
    setUpcoming([])
    notify('Upcoming calls cancelled · Everyone is refunded', before)
  }

  function undo() {
    setRequests(toast.undo.requests)
    setUpcoming(toast.undo.upcoming)
    setToast(null)
  }

  return (
    <div className="calls">
      <header className="page-head">
        <div className="page-head__text">
          <h1 className="page-head__title">Bookings</h1>
          <p className="page-head__subtitle">Manage 1:1 call requests from fans and brands, and your upcoming calls.</p>
        </div>
        <button type="button" className="d-btn d-btn--lg" onClick={() => navigate('/bookings/availability')}>
          <img src={calendarIcon} alt="" width="16" height="16" />
          Manage availability &amp; Pricing
        </button>
      </header>

      <section className="stats">
        {STATS.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat__box">
              <p className="stat__label">
                <span className="stat__icon">
                  <img src={broadcastIcon} alt="" width="13" height="13" />
                </span>
                {s.label}
              </p>
              <p className="stat__value">{s.value}</p>
            </div>
            <p className="stat__change">
              <img src={trendIcon} alt="" width="16" height="16" />
              <strong>{s.change}</strong> from last week
            </p>
          </div>
        ))}
      </section>

      <div className="calls__body">
        <div className="calls__main">
          <button type="button" className="calls__past">
            Past calls
            <img src={caretIcon} alt="" width="12" height="12" />
          </button>

          <section className="calls__section">
            <div className="section-head">
              <h2 className="section-head__title">NEEDS YOUR RESPONSE</h2>
              <span className="section-head__count">{requests.length}</span>
              <p className="section-head__note">Unanswered requests expire after 48h, or 2h before the call</p>
            </div>
            {requests.length === 0 && <p className="calls__empty">You’re all caught up — no requests waiting.</p>}
            {requests.map((r) => (
              <RequestCard
                key={r.id}
                request={r}
                onView={() => setOpenId(r.id)}
                onAccept={() => accept(r)}
                onDecline={() => setDeclineId(r.id)}
              />
            ))}
          </section>

          <section className="calls__section">
            <div className="section-head">
              <h2 className="section-head__title">UPCOMING</h2>
              <span className="section-head__count">{upcoming.length}</span>
            </div>
            {upcoming.length === 0 ? (
              <p className="calls__empty">No upcoming calls.</p>
            ) : (
              <UpcomingList calls={upcoming} callState={callState} onCancelAll={cancelAll} />
            )}
          </section>
        </div>

        <aside className="calls__side">
          {upcoming[0] && <NextCallCard call={upcoming[0]} state={upcoming[0].date === 5 ? callState : 'later'} />}
          <div className="ai-banner">
            <img src={sparkleIcon} alt="" width="16" height="16" />
            <p className="ai-banner__text">Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
            <button type="button" className="calls__past">
              View all
              <img src={caretIcon} alt="" width="12" height="12" />
            </button>
          </div>
        </aside>
      </div>

      {openRequest && (
        <RequestPanel
          request={openRequest}
          onClose={() => setOpenId(null)}
          onAccept={() => accept(openRequest)}
          onDecline={() => {
            setOpenId(null)
            setDeclineId(openRequest.id)
          }}
        />
      )}

      {declining && <DeclineModal request={declining} onClose={() => setDeclineId(null)} onDecline={() => decline(declining)} />}

      {toast && (
        <Toast key={toast.id} color="#1a9e58" actionLabel="Undo" onAction={undo} onDone={() => setToast(null)}>
          {toast.text}
        </Toast>
      )}
    </div>
  )
}
