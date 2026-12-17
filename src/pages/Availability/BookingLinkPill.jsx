import { useState } from 'react'
import { CREATOR } from '../../data/bookings.js'
import globeIcon from '../../assets/icons/globe.svg'
import arrowIcon from '../../assets/icons/arrow-up-right-white.svg'

// Floating "Your booking page" pill in the bottom-right corner.
export default function BookingLinkPill() {
  const [copied, setCopied] = useState(false)

  function copy() {
    navigator.clipboard?.writeText(`https://${CREATOR.bookingLink}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="link-pill">
      <img src={globeIcon} alt="" width="16" height="16" />
      <div className="link-pill__text">
        <span className="link-pill__label">Your booking page</span>
        <span className="link-pill__url">{CREATOR.bookingLink}</span>
      </div>
      <button type="button" className="d-btn d-btn--pill" onClick={copy}>
        {copied ? 'Copied' : 'Copy'}
      </button>
      <a className="d-btn d-btn--pill d-btn--dark" href={`https://${CREATOR.bookingLink}`} target="_blank" rel="noreferrer">
        <img src={arrowIcon} alt="" width="14" height="14" />
        Open
      </a>
    </div>
  )
}
