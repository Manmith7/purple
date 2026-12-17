import { useEffect, useRef, useState } from 'react'
import Button from '../../../components/Button.jsx'
import ErrorMessage from '../../../components/ErrorMessage.jsx'
import { checkOtp } from '../../../data/mockAuth.js'
import { BackButton, Heading } from './StepParts.jsx'

const LENGTH = 6
const RESEND_SECONDS = 30

// 3e — "Enter verification code": six boxes, auto-advance, paste support, resend timer.
export default function OtpStep({ phone, onBack, onSuccess }) {
  const [digits, setDigits] = useState(Array(LENGTH).fill(''))
  const [error, setError] = useState(false)
  const [seconds, setSeconds] = useState(RESEND_SECONDS)
  const inputs = useRef([])

  useEffect(() => {
    if (seconds === 0) return
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])

  function setDigit(index, value) {
    const next = [...digits]
    next[index] = value
    setDigits(next)
    setError(false)
  }

  function handleChange(index, e) {
    const value = e.target.value.replace(/\D/g, '')
    if (!value) return setDigit(index, '')
    // Typing or pasting several digits fills the following boxes too.
    const next = [...digits]
    value
      .slice(0, LENGTH - index)
      .split('')
      .forEach((d, i) => (next[index + i] = d))
    setDigits(next)
    setError(false)
    inputs.current[Math.min(index + value.length, LENGTH - 1)]?.focus()
  }

  function handleKeyDown(index, e) {
    if (e.key === 'Backspace' && !digits[index] && index > 0) inputs.current[index - 1]?.focus()
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (checkOtp(digits.join(''))) onSuccess()
    else setError(true)
  }

  const timeLeft = `00:${String(seconds).padStart(2, '0')}`

  return (
    <form className="auth-card" onSubmit={handleSubmit} noValidate>
      <BackButton onClick={onBack} />
      <Heading title="Enter verification code" subtitle={`We sent a 6-digit code to ${phone}.`} />

      <div className={`otp-row ${error ? 'otp-row--error' : ''}`}>
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={(el) => (inputs.current[i] = el)}
            className="otp-row__digit"
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            aria-label={`Digit ${i + 1}`}
            autoFocus={i === 0}
            value={digit}
            onFocus={(e) => e.target.select()}
            onChange={(e) => handleChange(i, e)}
            onKeyDown={(e) => handleKeyDown(i, e)}
          />
        ))}
      </div>

      {error && <ErrorMessage>That code didn't match. Try again.</ErrorMessage>}

      <div className="resend">
        <span className="resend__label">Didn't get a code?</span>
        <button
          type="button"
          className="resend__action"
          disabled={seconds > 0}
          onClick={() => setSeconds(RESEND_SECONDS)}
        >
          {seconds > 0 ? `Resend in ${timeLeft}` : 'Resend code'}
        </button>
      </div>

      <Button type="submit" disabled={digits.some((d) => !d)}>
        Verify
      </Button>
    </form>
  )
}
