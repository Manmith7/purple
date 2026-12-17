import Button from '../../../components/Button.jsx'
import { BackButton, EmailChip, Heading } from './StepParts.jsx'

// Forgot-password flow: "Reset your password" and then "Check your inbox".
export default function ResetStep({ email, sent, onBack, onEdit, onSend, onBackToLogin }) {
  return (
    <div className="auth-card">
      <BackButton onClick={onBack} />
      <EmailChip email={email} onEdit={onEdit} />

      {sent ? (
        <>
          <Heading title="Check your inbox" subtitle={`We've sent a password reset link to ${email}.`} />
          <Button onClick={onBackToLogin}>Back to Log In</Button>
          <p className="auth-card__footnote">
            Didn't get it?{' '}
            <button type="button" className="auth-card__footnote" onClick={onSend}>
              Resend link
            </button>
          </p>
        </>
      ) : (
        <>
          <Heading title="Reset your password" subtitle="We'll send a reset link to the email above." />
          <Button onClick={onSend}>Send Reset Link</Button>
        </>
      )}
    </div>
  )
}
