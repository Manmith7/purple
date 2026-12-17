import { useState } from 'react'
import Button from '../../../components/Button.jsx'
import TextField from '../../../components/TextField.jsx'
import ErrorMessage from '../../../components/ErrorMessage.jsx'
import brandMark from '../../../assets/brand-mark.png'
import mobileIcon from '../../../assets/icon-mobile.svg'
import envelopeIcon from '../../../assets/icon-envelope.svg'
import googleIcon from '../../../assets/icon-google.svg'
import appleIcon from '../../../assets/icon-apple.svg'
import { accountExists, isValidEmail, isValidPhone } from '../../../data/mockAuth.js'

// 3a — "Welcome to Creators.app": sign in with email or mobile number.
export default function StartStep({ email, phone, setEmail, setPhone, onEmailNext, onPhoneNext }) {
  const [mode, setMode] = useState('email') // 'email' | 'phone'
  const [error, setError] = useState('')

  const isEmail = mode === 'email'
  const value = isEmail ? email : phone

  function switchMode() {
    setMode(isEmail ? 'phone' : 'email')
    setError('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (isEmail) {
      if (!isValidEmail(email)) return setError('Please enter a valid email address.')
      onEmailNext(accountExists(email))
    } else {
      if (!isValidPhone(phone)) return setError('Please enter a valid mobile number.')
      onPhoneNext()
    }
  }

  return (
    <div className="auth-card auth-card--split">
      <form className="auth-card__section-a" onSubmit={handleSubmit} noValidate>
        <img className="auth-card__brand" src={brandMark} alt="Creators.app" />

        <div className="auth-card__heading auth-card__heading--center">
          <h2 className="auth-card__title-lg">Welcome to Creators.app</h2>
          <p className="auth-card__subtitle">Please sign in or sign up below.</p>
        </div>

        <div className="auth-card__label-row">
          <label className="auth-card__label" htmlFor="login-input">
            {isEmail ? 'Email' : 'Mobile number'}
          </label>
          <button type="button" className="auth-card__toggle" onClick={switchMode}>
            <img src={isEmail ? mobileIcon : envelopeIcon} alt="" width="16" height="16" />
            {isEmail ? 'Use Mobile Number' : 'Use Email'}
          </button>
        </div>

        <div className="auth-card__field-group">
          <TextField
            id="login-input"
            type={isEmail ? 'email' : 'tel'}
            placeholder={isEmail ? 'you@email.com' : '+91 98765 43210'}
            autoComplete={isEmail ? 'email' : 'tel'}
            value={value}
            error={Boolean(error)}
            onChange={(e) => {
              setError('')
              if (isEmail) setEmail(e.target.value)
              else setPhone(e.target.value)
            }}
          />
          {error && <ErrorMessage>{error}</ErrorMessage>}
        </div>

        <Button type="submit" disabled={!value.trim()}>
          {isEmail ? 'Continue with Email' : 'Send Code'}
        </Button>
      </form>

      <div className="auth-card__divider" />

      {isEmail && (
        <div className="auth-card__section-b">
          <button type="button" className="social-btn">
            <img src={googleIcon} alt="" width="20" height="20" />
            Sign in with Google
          </button>
          <button type="button" className="social-btn">
            <img src={appleIcon} alt="" width="20" height="20" />
            Sign in with Apple
          </button>
        </div>
      )}
    </div>
  )
}
