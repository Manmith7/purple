import { useState } from 'react'
import Button from '../../../components/Button.jsx'
import TextField from '../../../components/TextField.jsx'
import ErrorMessage from '../../../components/ErrorMessage.jsx'
import { isStrongPassword } from '../../../data/mockAuth.js'
import { BackButton, EmailChip, Heading } from './StepParts.jsx'

// 3c — new account: "Create a password".
export default function CreatePasswordStep({ email, onBack, onSuccess }) {
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState(false)

  const isWeak = touched && password.length > 0 && !isStrongPassword(password)

  function handleSubmit(e) {
    e.preventDefault()
    setTouched(true)
    if (isStrongPassword(password)) onSuccess()
  }

  return (
    <form className="auth-card" onSubmit={handleSubmit} noValidate>
      <BackButton onClick={onBack} />
      <EmailChip email={email} onEdit={onBack} />
      <Heading title="Create a password" subtitle="You're creating a new Creators.app account." />

      <div className="auth-card__field-group auth-card__field-group--loose">
        <TextField
          type="password"
          placeholder="Password"
          autoComplete="new-password"
          autoFocus
          value={password}
          error={isWeak}
          onBlur={() => setTouched(true)}
          onChange={(e) => setPassword(e.target.value)}
        />
        {isWeak ? (
          <ErrorMessage>Password must be 8+ characters and include a letter, a number, and a symbol.</ErrorMessage>
        ) : (
          <p className="auth-card__hint">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>
        )}
      </div>

      <Button type="submit" disabled={!password || isWeak}>
        Create Account
      </Button>
    </form>
  )
}
