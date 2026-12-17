import videoIcon from '../../../assets/icons/video-white.svg'
import videoInk from '../../../assets/icons/video-md.svg'

const STATES = {
  later: { chip: 'Next call', when: 'in 2h 15m', hint: 'You can join 10 minutes before the call.' },
  soon: { chip: 'Next call', when: 'in 8 min', hint: (name) => `Check your camera and mic in the lobby before ${name} joins.` },
  live: { chip: 'Live now', when: 'Started 2 min ago', hint: (name) => `${name} is waiting for you.` },
}

// Dark "Next call" card in the right column (later → join window → live).
export default function NextCallCard({ call, state }) {
  const s = STATES[state]
  const hint = typeof s.hint === 'function' ? s.hint(call.firstName) : s.hint

  return (
    <section className="next-call">
      <div className="next-call__top">
        <span className={`next-call__chip ${state === 'live' ? 'next-call__chip--live' : ''}`}>
          {state === 'live' && <span className="call-status__dot" />}
          {s.chip}
        </span>
        <span className="next-call__when">{s.when}</span>
      </div>
      <div className="next-call__who">
        <span className="next-call__avatar">{call.name[0]}</span>
        <div>
          <p className="next-call__name">{call.name}</p>
          <p className="next-call__meta">
            Today · {call.shortTime} · {call.type} · {call.duration} min
          </p>
        </div>
      </div>
      {state === 'later' && (
        <button type="button" className="next-call__button" disabled>
          Opens at 3:50 PM
        </button>
      )}
      {state === 'soon' && (
        <button type="button" className="next-call__button next-call__button--white">
          <img src={videoInk} alt="" width="16" height="16" />
          Join call
        </button>
      )}
      {state === 'live' && (
        <button type="button" className="next-call__button next-call__button--live">
          <img src={videoIcon} alt="" width="16" height="16" />
          Join now
        </button>
      )}
      <p className="next-call__hint">{hint}</p>
    </section>
  )
}
