import { useEffect, useRef, useState } from 'react'
import { formatTime, TIME_OPTIONS } from '../../data/bookings.js'
import caretIcon from '../../assets/icons/caret-down-xs.svg'
import checkIcon from '../../assets/icons/check-ink.svg'

/*
  Small dropdown for picking a time (C25 in the design).
  Times that are already taken show greyed out with "In use".
*/
export default function TimeSelect({ value, onChange, isDisabled, highlight = false }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const listRef = useRef(null)

  // Close when clicking anywhere else.
  useEffect(() => {
    if (!open) return
    const onDown = (e) => !wrapRef.current.contains(e.target) && setOpen(false)
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  // Scroll so the selected time shows with two earlier times above it.
  useEffect(() => {
    if (!open) return
    const selected = listRef.current.querySelector('[aria-selected="true"]')
    if (selected) listRef.current.scrollTop = selected.offsetTop - listRef.current.offsetTop - 2 * selected.offsetHeight
  }, [open])

  return (
    <div className="time-select" ref={wrapRef}>
      <button
        type="button"
        className={`time-select__button ${open || highlight ? 'time-select__button--active' : ''}`}
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {formatTime(value)}
        <img src={caretIcon} alt="" width="11" height="11" />
      </button>

      {open && (
        <div className="time-list">
          <ul className="time-list__options" role="listbox" ref={listRef}>
            {TIME_OPTIONS.map((t) => {
              const disabled = isDisabled(t)
              const selected = t === value
              return (
                <li key={t}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    disabled={disabled}
                    className={`time-list__option ${selected ? 'time-list__option--selected' : ''}`}
                    onClick={() => {
                      onChange(t)
                      setOpen(false)
                    }}
                  >
                    {formatTime(t)}
                    {disabled && <span className="time-list__in-use">In use</span>}
                    {selected && <img src={checkIcon} alt="" width="12" height="12" />}
                  </button>
                </li>
              )
            })}
          </ul>
          <p className="time-list__note">Times already in your hours are greyed out.</p>
        </div>
      )}
    </div>
  )
}
