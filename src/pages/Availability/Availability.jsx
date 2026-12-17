import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/DashboardLayout.jsx'
import Toast from '../../components/Toast.jsx'
import { WEEKLY_HOURS, UNAVAILABLE_DAYS } from '../../data/bookings.js'
import { markBookingsSetUp } from '../Bookings/setup.js'
import WeeklyHours from './WeeklyHours.jsx'
import UnavailableDays from './UnavailableDays.jsx'
import BookingRules from './BookingRules.jsx'
import PricingCard from './PricingCard.jsx'
import UnsavedChangesModal from './UnsavedChangesModal.jsx'
import BookingLinkPill from './BookingLinkPill.jsx'
import arrowLeft from '../../assets/icons/arrow-left.svg'
import globeIcon from '../../assets/icons/globe-sm.svg'
import caretIcon from '../../assets/icons/caret-down-sm.svg'
import calendarIcon from '../../assets/icons/calendar-md.svg'
import currencyIcon from '../../assets/icons/currency.svg'
import './Availability.css'

const TABS = [
  { id: 'availability', label: 'Availability', icon: calendarIcon },
  { id: 'pricing', label: 'Pricing', icon: currencyIcon },
]

/*
  /bookings/availability — weekly hours, days off, booking rules and prices.
  Weekly hours are only stored when "Save availability" is pressed;
  leaving with unsaved changes asks first (C41 / C42).
*/
export default function Availability() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('availability')
  const [savedHours, setSavedHours] = useState(WEEKLY_HOURS)
  const [hours, setHours] = useState(WEEKLY_HOURS)
  const [daysOff, setDaysOff] = useState(UNAVAILABLE_DAYS)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState(null)
  const [pending, setPending] = useState(null) // where to go after the "save changes?" popup: { type: 'page'|'tab', to }

  const dirty = hours !== savedHours

  function save(after) {
    setSaving(true)
    // Pretend to talk to a server for a moment.
    setTimeout(() => {
      setSaving(false)
      setSavedHours(hours)
      markBookingsSetUp()
      setToast({ id: Date.now(), text: 'Availability saved · Your booked calls stay as they are' })
      after?.()
    }, 900)
  }

  // Called by the sidebar and the back link. Returning false stops the navigation.
  function leaveTo(to) {
    if (!dirty) return true
    setPending({ type: 'page', to })
    return false
  }

  function goBack() {
    if (leaveTo('/bookings')) navigate('/bookings')
  }

  function switchTab(id) {
    if (id === tab) return
    if (dirty) setPending({ type: 'tab', to: id })
    else setTab(id)
  }

  // Finish what the user was doing before the popup appeared.
  function continuePending() {
    const { type, to } = pending
    setPending(null)
    if (type === 'tab') setTab(to)
    else navigate(to)
  }

  function discard() {
    setHours(savedHours)
    continuePending()
  }

  return (
    <DashboardLayout onNavigate={leaveTo}>
      <div className="avail">
        <button type="button" className="avail__back" onClick={goBack}>
          <img src={arrowLeft} alt="" width="14" height="14" />
          Bookings
        </button>

        <header className="page-head avail__head">
          <div className="page-head__text">
            <h1 className="page-head__title">Availability &amp; pricing</h1>
            <p className="page-head__subtitle">Set when people can book you, and what your calls cost.</p>
          </div>
          <button type="button" className="avail__timezone">
            <img src={globeIcon} alt="" width="14" height="14" />
            Asia/Kolkata (IST)
            <img src={caretIcon} alt="" width="12" height="12" />
          </button>
          <button
            type="button"
            className={`d-btn d-btn--lg d-btn--dark avail__save ${saving ? 'avail__save--saving' : ''}`}
            disabled={!dirty && !saving}
            onClick={() => save()}
          >
            {saving ? 'Saving…' : 'Save availability'}
          </button>
        </header>

        <div className="avail-tabs" role="tablist">
          {TABS.map((t) => (
            <button
              type="button"
              role="tab"
              key={t.id}
              aria-selected={tab === t.id}
              className={`avail-tabs__tab ${tab === t.id ? 'avail-tabs__tab--active' : ''}`}
              onClick={() => switchTab(t.id)}
            >
              <img src={t.icon} alt="" width="14" height="14" className={tab === t.id ? 'invert' : ''} />
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'availability' ? (
          <div className="avail__body">
            <WeeklyHours hours={hours} setHours={setHours} />
            <aside className="avail__side">
              <UnavailableDays daysOff={daysOff} setDaysOff={setDaysOff} />
              <BookingRules />
              <section className="d-card avail-card">
                <h2 className="avail-card__title">Barter collaborations</h2>
                <p className="avail-card__text">
                  Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram
                  follower count.
                </p>
                <p className="barter__status">
                  <span className="barter__dot" />
                  Available to you — under 10,000 Instagram followers
                </p>
                <p className="avail-card__text">
                  AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
                </p>
              </section>
            </aside>
          </div>
        ) : (
          <PricingCard />
        )}
      </div>

      <BookingLinkPill />

      {pending && (
        <UnsavedChangesModal
          toTab={pending.type === 'tab'}
          saving={saving}
          onDiscard={discard}
          onSave={() => save(continuePending)}
          onStay={() => setPending(null)}
        />
      )}

      {toast && (
        <Toast key={toast.id} onDone={() => setToast(null)}>
          {toast.text}
        </Toast>
      )}
    </DashboardLayout>
  )
}
