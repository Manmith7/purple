import { useState } from 'react'
import Modal from '../../components/Modal.jsx'
import { TODAY, BOOKED_LATER, shortDate, monthShort } from '../../data/bookings.js'
import caretLeft from '../../assets/icons/caret-left.svg'
import caretRight from '../../assets/icons/caret-right-grey.svg'
import calendarIcon from '../../assets/icons/calendar-sm.svg'
import warningIcon from '../../assets/icons/warning-amber.svg'

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const DAY_MS = 86400000

// All the cells for one month, starting on Monday. Empty cells are null.
function monthCells(year, month) {
  const first = new Date(year, month, 1)
  const blanks = (first.getDay() + 6) % 7
  const count = new Date(year, month + 1, 0).getDate()
  return [...Array(blanks).fill(null), ...Array.from({ length: count }, (_, i) => new Date(year, month, i + 1))]
}

const sameDay = (a, b) => a && b && a.getTime() === b.getTime()
const between = (d, from, to) => d >= from && d <= to
const daysCount = (from, to) => Math.round((to - from) / DAY_MS) + 1

// "Add unavailable days" popup with a range calendar (C27).
export default function AddDaysOffModal({ daysOff, onAdd, onClose }) {
  const [month, setMonth] = useState(new Date(TODAY.getFullYear(), TODAY.getMonth(), 1))
  const [from, setFrom] = useState(null)
  const [to, setTo] = useState(null)
  const [note, setNote] = useState('')

  const isBlocked = (d) => daysOff.some((x) => between(d, x.from, x.to))
  const isPast = (d) => d < TODAY

  // First click picks the start, second click the end (clicking earlier restarts).
  function pick(d) {
    if (!from || to || d < from) {
      setFrom(d)
      setTo(null)
    } else {
      // Stop the range at the first day that is already blocked.
      let end = from
      for (let day = from; day <= d; day = new Date(day.getTime() + DAY_MS)) {
        if (isBlocked(day)) break
        end = day
      }
      setTo(end)
    }
  }

  const end = to || from
  const clashes = from ? BOOKED_LATER.filter((c) => between(c.date, from, end)) : []
  const blockedInMonth = daysOff.filter((x) => x.from.getMonth() === month.getMonth())
  const shiftMonth = (n) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1))

  return (
    <Modal onClose={onClose} labelledBy="days-off-title">
      <div className="modal__head">
        <div className="modal__titles">
          <h2 className="modal__title" id="days-off-title">
            Add unavailable days
          </h2>
          <p className="modal__subtitle">Pick the days you’re not available. No one can book you on these days.</p>
        </div>
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>

      <div className="cal">
        <div className="cal__head">
          <button
            type="button"
            className="cal__nav"
            onClick={() => shiftMonth(-1)}
            disabled={month <= new Date(TODAY.getFullYear(), TODAY.getMonth(), 1)}
            aria-label="Previous month"
          >
            <img src={caretLeft} alt="" width="14" height="14" />
          </button>
          <span className="cal__month">
            {MONTH_NAMES[month.getMonth()]} {month.getFullYear()}
          </span>
          <button type="button" className="cal__nav" onClick={() => shiftMonth(1)} aria-label="Next month">
            <img src={caretRight} alt="" width="14" height="14" />
          </button>
        </div>

        <div className="cal__grid">
          {WEEKDAYS.map((w) => (
            <span className="cal__weekday" key={w}>
              {w}
            </span>
          ))}
          {monthCells(month.getFullYear(), month.getMonth()).map((d, i) => {
            if (!d) return <span key={`blank-${i}`} />
            const disabled = isPast(d) || isBlocked(d)
            const selected = from && between(d, from, end)
            let cls = 'cal__day'
            if (isPast(d)) cls += ' cal__day--past'
            else if (isBlocked(d)) cls += ' cal__day--blocked'
            if (selected) cls += sameDay(d, from) || sameDay(d, end) ? ' cal__day--end' : ' cal__day--mid'
            if (selected && sameDay(d, from) && !sameDay(from, end)) cls += ' cal__day--start'
            if (selected && sameDay(d, end) && !sameDay(from, end)) cls += ' cal__day--finish'
            return (
              <button type="button" key={d.getDate()} className={cls} disabled={disabled} onClick={() => pick(d)}>
                {d.getDate()}
              </button>
            )
          })}
        </div>

        {blockedInMonth.map((x) => (
          <p className="cal__caption" key={x.id}>
            {monthShort(x.from)} {x.from.getDate()}–{x.to.getDate()} is already unavailable ({x.note})
          </p>
        ))}
      </div>

      {from && (
        <p className="days-off__summary">
          <img src={calendarIcon} alt="" width="14" height="14" />
          {sameDay(from, end) ? shortDate(from) : `${shortDate(from)} – ${shortDate(end)}`} · {daysCount(from, end)}{' '}
          {daysCount(from, end) === 1 ? 'day' : 'days'} unavailable
        </p>
      )}

      <label className="days-off__field">
        <span className="days-off__label">Note for yourself (optional)</span>
        <input
          className="days-off__input"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Travelling"
          maxLength={40}
        />
      </label>

      {clashes.length > 0 && (
        <div className="days-off__warning">
          <p className="days-off__warning-title">
            <img src={warningIcon} alt="" width="16" height="16" />
            {clashes.length} booked {clashes.length === 1 ? 'call falls' : 'calls fall'} on these days
          </p>
          {clashes.map((c) => (
            <p className="days-off__call" key={c.name}>
              <strong>{c.name}</strong> {c.label}
            </p>
          ))}
          <p className="days-off__warning-text">
            These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to
            pick another time.
          </p>
        </div>
      )}

      <div className="modal__footer">
        <button type="button" className="d-btn d-btn--lg" onClick={onClose}>
          Cancel
        </button>
        <button
          type="button"
          className="d-btn d-btn--lg d-btn--dark"
          disabled={!from}
          onClick={() => onAdd({ from, to: end, note: note.trim() })}
        >
          Add unavailable days
        </button>
      </div>
    </Modal>
  )
}
