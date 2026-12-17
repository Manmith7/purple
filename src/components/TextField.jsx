import { useState } from 'react'
import eyeIcon from '../assets/icon-eye.svg'
import './TextField.css'

/*
  Single-line input from the design system.
  type="password" adds the eye button that shows / hides the value.
*/
export default function TextField({ type = 'text', error = false, className = '', ...props }) {
  const [visible, setVisible] = useState(false)
  const isPassword = type === 'password'

  return (
    <div className={`field ${error ? 'field--error' : ''} ${className}`}>
      <input className="field__input" type={isPassword && visible ? 'text' : type} {...props} />
      {isPassword && (
        <button
          type="button"
          className="field__eye"
          aria-label={visible ? 'Hide password' : 'Show password'}
          onClick={() => setVisible((v) => !v)}
        >
          <img src={eyeIcon} alt="" width="20" height="20" />
        </button>
      )}
    </div>
  )
}
