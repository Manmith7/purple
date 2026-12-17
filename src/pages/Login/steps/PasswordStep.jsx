import { useState } from 'react'
import Button from '../../../components/Button.jsx'
import TextField from '../../../components/TextField.jsx'
import ErrorMessage from '../../../components/ErrorMessage.jsx'
import { checkPassword } from '../../../data/mockAuth.js'
import { BackButton, EmailChip, Heading } from './StepParts.jsx'

// 3b — existing account: "Enter your password".
export default function PasswordStep({ email, onBack, onForgot, onSuccess }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (checkPassword(password)) onSuccess()
    else setError(true)
  }

  return (
    <form className="auth-card" onSubmit={handleSubmit} noValidate>
      <BackButton onClick={onBack} />
      <EmailChip email={email} onEdit={onBack} />
      <Heading title="Enter your password" subtitle="Welcome back! Enter your password to continue." />

      <div className="auth-card__field-group">
        <TextField
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          autoFocus
          value={password}
          error={error}
          onChange={(e) => {
            setPassword(e.target.value)
            setError(false)
          }}
        />
        {error && <ErrorMessage>Incorrect password. Try again or reset it.</ErrorMessage>}
        <button type="button" className="auth-card__link" onClick={onForgot}>
          Forgot password?
        </button>
      </div>

      <Button type="submit" disabled={!password}>
        Log In
      </Button>
    </form>
  )
}
