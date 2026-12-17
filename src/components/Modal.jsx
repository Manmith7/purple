import { useEffect } from 'react'

/*
  Centered popup on a dark scrim. Closes on Escape or when the scrim is clicked.
  size: "md" (560px, default) | "sm" (440px)
*/
export default function Modal({ children, onClose, size = 'md', labelledBy }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal-scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className={`modal ${size === 'sm' ? 'modal--sm' : ''}`} role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
        {children}
      </div>
    </div>
  )
}
