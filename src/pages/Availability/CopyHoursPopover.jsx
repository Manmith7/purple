import { useEffect, useRef, useState } from 'react'
import { formatRange } from '../../data/bookings.js'
import checkIcon from '../../assets/icons/check-sm.svg'

const SHORT = { Monday: 'Mon', Tuesday: 'Tue', Wednesday: 'Wed', Thursday: 'Thu', Friday: 'Fri', Saturday: 'Sat', Sunday: 'Sun' }
const sameHours = (a, b) => JSON.stringify(a.blocks) === JSON.stringify(b.blocks)

// "Copy Monday's hours to…" popover (C26 / C26b).
export default function CopyHoursPopover({ hours, from, onCopy, onClose }) {
  const source = hours[from]
  const ref = useRef(null)
  const others = hours.map((d, i) => ({ ...d, index: i })).filter((d) => d.index !== from)
  const matching = others.filter((d) => d.on && sameHours(d, source))

  // Weekdays with different hours are picked by default.
  const [picked, setPicked] = useState(() =>
    others.filter((d) => d.index < 5 && !(d.on && sameHours(d, source))).map((d) => d.index),
  )

  useEffect(() => {
    const onDown = (e) => !ref.current.contains(e.target) && !e.target.closest('.day-row__copy') && onClose()
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [onClose])

  const toggle = (i) => setPicked(picked.includes(i) ? picked.filter((p) => p !== i) : [...picked, i])

  const matchNames = matching.map((d) => SHORT[d.day])
  const matchText =
    matchNames.length > 1 ? `${matchNames.slice(0, -1).join(', ')} and ${matchNames.at(-1)}` : matchNames[0]

  return (
    <div className="copy-pop" ref={ref} role="dialog" aria-label={`Copy ${source.day}'s hours`}>
      <p className="copy-pop__title">Copy {source.day}’s hours to</p>
      <p className="copy-pop__hours">{source.blocks.map(formatRange).join(', ')}</p>

      {matching.length > 0 && (
        <p className="copy-pop__note">
          {matchText} already {matching.length > 1 ? 'have' : 'has'} these hours — nothing to copy there.
        </p>
      )}

      {others.map((d) => {
        const same = d.on && sameHours(d, source)
        const on = picked.includes(d.index)
        return (
          <button
            type="button"
            key={d.day}
            className={`copy-pop__option ${same ? 'copy-pop__option--same' : ''}`}
            disabled={same}
            onClick={() => toggle(d.index)}
          >
            <span className={`checkbox checkbox--sm ${on ? 'checkbox--on' : ''} ${same ? 'checkbox--disabled' : ''}`}>
              {on && <img src={checkIcon} alt="" width="12" height="12" />}
            </span>
            <span className="copy-pop__day">{d.day}</span>
            {same && <span className="copy-pop__hint">Same hours</span>}
            {!d.on && <span className="copy-pop__hint">Turns it on</span>}
          </button>
        )
      })}

      <p className="copy-pop__footnote">Replaces the hours on the days you pick.</p>
      <div className="copy-pop__actions">
        <button type="button" className="d-btn" onClick={onClose}>
          Cancel
        </button>
        <button type="button" className="d-btn d-btn--dark" disabled={!picked.length} onClick={() => onCopy(picked)}>
          Copy to {picked.length} {picked.length === 1 ? 'day' : 'days'}
        </button>
      </div>
    </div>
  )
}
