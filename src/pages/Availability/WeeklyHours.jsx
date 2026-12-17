import { useState } from 'react'
import { formatRange, TIME_OPTIONS } from '../../data/bookings.js'
import TimeSelect from './TimeSelect.jsx'
import CopyHoursPopover from './CopyHoursPopover.jsx'
import checkIcon from '../../assets/icons/check-white.svg'
import checkSmIcon from '../../assets/icons/check-sm.svg'
import shieldIcon from '../../assets/icons/shield.svg'

const DEFAULT_BLOCK = { start: 600, end: 1080 } // 10:00 AM – 6:00 PM

// Is `time` already inside one of the day's blocks? (used to grey out options)
const inUse = (blocks, time) => blocks.some((b) => time >= b.start && time <= b.end)

// "Weekly hours" card: one row per day with its time blocks.
export default function WeeklyHours({ hours, setHours }) {
  const [adding, setAdding] = useState(null) // { day, start, end } while the inline editor is open
  const [copyFrom, setCopyFrom] = useState(null) // index of the day whose "Copy" popover is open

  function updateDay(index, changes) {
    setHours(hours.map((d, i) => (i === index ? { ...d, ...changes } : d)))
  }

  function toggleDay(index) {
    const day = hours[index]
    if (day.on) updateDay(index, { on: false, blocks: [] })
    else updateDay(index, { on: true, blocks: [DEFAULT_BLOCK] })
    if (adding?.day === index) setAdding(null)
  }

  function startAdding(index) {
    const blocks = hours[index].blocks
    const lastEnd = blocks.length ? Math.max(...blocks.map((b) => b.end)) : 540
    const start = Math.min(lastEnd + 60, TIME_OPTIONS.at(-3))
    setAdding({ day: index, start, end: Math.min(start + 120, TIME_OPTIONS.at(-1)) })
    setCopyFrom(null)
  }

  function saveNewBlock() {
    const { day, start, end } = adding
    const blocks = [...hours[day].blocks, { start, end }].sort((a, b) => a.start - b.start)
    updateDay(day, { blocks })
    setAdding(null)
  }

  function copyHours(targets) {
    const source = hours[copyFrom]
    setHours(hours.map((d, i) => (targets.includes(i) ? { ...d, on: true, blocks: source.blocks } : d)))
    setCopyFrom(null)
  }

  return (
    <section className="d-card avail-card weekly">
      <div className="avail-card__head">
        <h2 className="avail-card__title avail-card__title--lg">Weekly hours</h2>
        <p className="weekly__intro">
          Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow
          your AI agent’s hours while it’s on.
        </p>
      </div>

      <div className="weekly__days">
        {hours.map((day, i) => {
          const isAdding = adding?.day === i
          return (
            <div className={`day-row ${day.on ? '' : 'day-row--off'}`} key={day.day}>
              <button
                type="button"
                className={`checkbox ${day.on ? 'checkbox--on' : ''}`}
                onClick={() => toggleDay(i)}
                role="checkbox"
                aria-checked={day.on}
                aria-label={day.day}
              >
                {day.on && <img src={checkIcon} alt="" width="13" height="13" />}
              </button>
              <span className="day-row__name">{day.day}</span>

              <div className="day-row__blocks">
                {!day.on && <span className="day-row__off">Unavailable</span>}
                {day.blocks.map((b) => (
                  <span className="time-block" key={b.start}>
                    {formatRange(b)}
                  </span>
                ))}
                {day.on && !isAdding && (
                  <button type="button" className="day-row__add" onClick={() => startAdding(i)} aria-label={`Add hours on ${day.day}`}>
                    +
                  </button>
                )}
                {isAdding && <span className="day-row__break" />}
                {isAdding && (
                  <div className="new-block">
                    <TimeSelect
                      value={adding.start}
                      isDisabled={(t) => inUse(day.blocks, t)}
                      onChange={(start) => setAdding({ ...adding, start, end: Math.max(adding.end, start + 30) })}
                      highlight
                    />
                    <span className="new-block__dash">–</span>
                    <TimeSelect
                      value={adding.end}
                      isDisabled={(t) => t <= adding.start || day.blocks.some((b) => b.start < t && b.end > adding.start)}
                      onChange={(end) => setAdding({ ...adding, end })}
                    />
                    <button type="button" className="new-block__ok" onClick={saveNewBlock} aria-label="Add these hours">
                      <img src={checkSmIcon} alt="" width="14" height="14" />
                    </button>
                    <button type="button" className="new-block__cancel" onClick={() => setAdding(null)} aria-label="Cancel">
                      ✕
                    </button>
                  </div>
                )}
              </div>

              <div className="day-row__copy-wrap">
                <button
                  type="button"
                  className={`day-row__copy ${copyFrom === i ? 'day-row__copy--active' : ''}`}
                  disabled={!day.on}
                  onClick={() => setCopyFrom(copyFrom === i ? null : i)}
                >
                  Copy
                </button>
                {copyFrom === i && (
                  <CopyHoursPopover hours={hours} from={i} onCopy={copyHours} onClose={() => setCopyFrom(null)} />
                )}
              </div>
            </div>
          )
        })}
      </div>

      <p className="weekly__note">
        <img src={shieldIcon} alt="" width="14" height="14" />
        Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your
        approval, and unanswered requests expire after 48h or 2h before the call.
      </p>
    </section>
  )
}
