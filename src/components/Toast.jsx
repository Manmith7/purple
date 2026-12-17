import { useEffect, useRef } from 'react'
import checkIcon from '../assets/icons/check-toast.svg'

/*
  Green confirmation bar at the bottom of the page. Hides itself after a few seconds.
  Give it a new `key` to show a new message.
*/
export default function Toast({ children, actionLabel, onAction, onDone, color = '#2e9260' }) {
  // Keep the latest onDone without restarting the timer on every render.
  const done = useRef(onDone)
  useEffect(() => {
    done.current = onDone
  })

  useEffect(() => {
    const timer = setTimeout(() => done.current(), 4000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="toast" role="status" style={{ background: color }}>
      <img src={checkIcon} alt="" width="16" height="16" />
      <span>{children}</span>
      {actionLabel && (
        <button type="button" className="toast__action" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  )
}
