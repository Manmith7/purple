import { Link } from 'react-router-dom'
import './Landing.css'

// "Landing Page — Lo-Fi (Dummy)" from the design. The login popup opens on top of it.
export default function Landing() {
  return (
    <div className="landing">
      <nav className="landing__nav">
        <div className="landing__logo" />
        <div className="landing__links">
          <span>Nav 1</span>
          <span>Nav 2</span>
          <span>Nav 3</span>
          <span>Nav 4</span>
        </div>
        <div className="landing__actions">
          <Link to="/login" className="landing__signin">
            Sign In
          </Link>
          <Link to="/login" className="landing__join">
            Join as a Creator
          </Link>
        </div>
      </nav>

      <header className="landing__hero">
        <p className="landing__eyebrow">PLACEHOLDER EYEBROW TEXT</p>
        <h1 className="landing__title">Lo-Fi Dummy Headline Goes Here</h1>
        <p className="landing__copy">
          Placeholder supporting copy for the dummy landing page. This text stands in for real
          messaging until content is finalized.
        </p>
        <div className="landing__ctas">
          <Link to="/login" className="landing__cta landing__cta--primary">
            Get Started
          </Link>
          <span className="landing__cta landing__cta--secondary">Learn More</span>
        </div>
        <div className="landing__image">IMAGE PLACEHOLDER</div>
      </header>
    </div>
  )
}
