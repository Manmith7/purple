import { useNavigate } from 'react-router-dom'
import arrowUpRight from '../../assets/icons/arrow-up-right.svg'
import calendarIcon from '../../assets/icons/calendar-sm.svg'
import handshakeIcon from '../../assets/icons/handshake-sm.svg'
import './Intro.css'

// C0 — first-time intro: hero + "Get started" steps.
export default function Intro() {
  const navigate = useNavigate()
  const setUp = () => navigate('/bookings/availability')

  return (
    <div className="intro">
      <header className="page-head__text">
        <h1 className="intro__title">Bookings</h1>
        <p className="page-head__subtitle">Get booked for 1:1 calls by fans and brands.</p>
      </header>

      <section className="intro-hero">
        <div className="intro-hero__copy">
          <p className="intro-hero__eyebrow">BOOKINGS · 1:1 CALLS</p>
          <h2 className="intro-hero__title">
            Get paid for your time,
            <br />
            and let brands come to you
          </h2>
          <p className="intro-hero__text">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and
            prices — and approve every request.
          </p>
          <button type="button" className="intro-hero__cta" onClick={setUp}>
            Set up bookings
            <img src={arrowUpRight} alt="" width="16" height="16" />
          </button>
          <p className="intro-hero__hint">Takes about 3 minutes. Nothing goes live until you share your link.</p>
        </div>

        {/* Decorative preview of a booking request */}
        <div className="intro-visual" aria-hidden="true">
          <span className="intro-visual__ring intro-visual__ring--lg" />
          <span className="intro-visual__ring intro-visual__ring--md" />
          <span className="intro-visual__ring intro-visual__ring--sm" />
          <div className="intro-visual__card">
            <div className="intro-visual__row">
              <span className="intro-visual__avatar">P</span>
              <span className="intro-visual__who">
                <strong>Priya Sharma</strong>
                <span>Video · 30 min · Thu 4:00 PM</span>
              </span>
              <strong className="intro-visual__price">₹1,500</strong>
            </div>
            <div className="intro-visual__buttons">
              <span className="intro-visual__btn">Decline</span>
              <span className="intro-visual__btn intro-visual__btn--dark">Accept</span>
            </div>
          </div>
          <span className="intro-visual__tag">
            <img src={handshakeIcon} alt="" width="12" height="12" />
            Nike wants a collab call
          </span>
        </div>
      </section>

      <section className="get-started">
        <div className="get-started__head">
          <p className="get-started__label">GET STARTED · 2 STEPS + 2 s OPTIONAL</p>
          <span className="get-started__progress">
            <span />
            <span />
          </span>
          <span className="get-started__count">0 of 2 done</span>
        </div>
        <div className="get-started__steps">
          <div className="get-started__step">
            <span className="get-started__num">1</span>
            <h3 className="get-started__title">Set your hours &amp; prices</h3>
            <p className="get-started__text">Pick when people can book you and what each call costs — all on one page.</p>
            <button type="button" className="d-btn d-btn--dark get-started__btn" onClick={setUp}>
              <img src={calendarIcon} alt="" width="14" height="14" className="invert" />
              Set hours &amp; prices
            </button>
          </div>
          <div className="get-started__step">
            <span className="get-started__num">2</span>
            <h3 className="get-started__title">
              Let AI take brand calls <span className="d-chip">Optional</span>
            </h3>
            <p className="get-started__text">
              Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
