import { useLocation, useNavigate } from 'react-router-dom'
import { CREATOR } from '../data/bookings.js'
import houseIcon from '../assets/icons/house.svg'
import calendarIcon from '../assets/icons/calendar.svg'
import chatIcon from '../assets/icons/chatcircledots.svg'
import chartIcon from '../assets/icons/chartbar.svg'
import handshakeIcon from '../assets/icons/handshake.svg'
import lightningIcon from '../assets/icons/lightning.svg'
import imagesIcon from '../assets/icons/images.svg'
import walletIcon from '../assets/icons/wallet.svg'
import bookIcon from '../assets/icons/bookopen.svg'
import caretIcon from '../assets/icons/caret-right-md.svg'
import './Sidebar.css'

// Only "Bookings" is part of this assignment; the other items are shown but not built.
const NAV = [
  {
    title: 'OVERVIEW',
    items: [
      { label: 'Home', icon: houseIcon },
      { label: 'Bookings', icon: calendarIcon, to: '/bookings' },
      { label: 'Messages', icon: chatIcon },
      { label: 'Analytics', icon: chartIcon },
    ],
  },
  {
    title: 'MAIN',
    items: [
      { label: 'Brands & Work', icon: handshakeIcon, badge: 3 },
      { label: 'DM Automation', icon: lightningIcon },
      { label: 'Scheduling Posts', icon: imagesIcon },
    ],
  },
  {
    title: 'MORE',
    items: [
      { label: 'Wallet & Earnings', icon: walletIcon },
      { label: 'Learn & Earn', icon: bookIcon },
    ],
  },
]

export default function Sidebar({ onNavigate }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  function go(to) {
    if (!to) return
    if (onNavigate && onNavigate(to) === false) return
    navigate(to)
  }

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__logo" />
        Creators.app
      </div>

      <div className="sidebar__group">
        <p className="sidebar__heading sidebar__heading--flush">YOUR WEBSITE</p>
        <div className="sidebar__website">
          <span className="avatar-initials">{CREATOR.websiteInitials}</span>
          <span className="sidebar__website-url">{CREATOR.website}</span>
          <img src={caretIcon} alt="" width="16" height="16" />
        </div>
      </div>

      {NAV.map((group) => (
        <nav className="sidebar__group sidebar__group--tight" key={group.title}>
          <p className="sidebar__heading">{group.title}</p>
          {group.items.map((item) => {
            const active = item.to && pathname.startsWith(item.to)
            return (
              <button
                type="button"
                key={item.label}
                className={`sidebar__item ${active ? 'sidebar__item--active' : ''}`}
                onClick={() => go(item.to)}
              >
                <span className="sidebar__item-label">
                  <img src={item.icon} alt="" width="16" height="16" />
                  {item.label}
                </span>
                {item.badge && <span className="sidebar__badge">{item.badge}</span>}
              </button>
            )
          })}
        </nav>
      ))}

      <div className="sidebar__spacer" />

      <div className="sidebar__account">
        <span className="avatar-initials">{CREATOR.initials}</span>
        <span className="sidebar__account-text">
          <span className="sidebar__account-name">{CREATOR.name}</span>
          <span className="sidebar__account-email">{CREATOR.email}</span>
        </span>
        <span className="sidebar__account-carets">
          <img src={caretIcon} alt="" width="16" height="16" style={{ transform: 'rotate(-90deg)' }} />
          <img src={caretIcon} alt="" width="16" height="16" style={{ transform: 'rotate(90deg)' }} />
        </span>
      </div>
    </aside>
  )
}
