import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Landing from '../Landing/Landing.jsx'
import Profile from '../Profile/Profile.jsx'
import StartStep from './steps/StartStep.jsx'
import PasswordStep from './steps/PasswordStep.jsx'
import CreatePasswordStep from './steps/CreatePasswordStep.jsx'
import OtpStep from './steps/OtpStep.jsx'
import ResetStep from './steps/ResetStep.jsx'
import './Login.css'

/*
  The whole sign-in / sign-up flow lives in this one page.
  `step` decides which card is shown on top of the blurred landing page:

    start ──email──> password (existing account) ──> /bookings
      │                 └─ forgot ─> reset ─> inbox ─> back to password
      ├──email──> create (new account) ──> profile ──> /website ──> /bookings
      └──phone──> otp ──> profile ──> /website ──> /bookings

  Per the design's dev note, existing users skip profile completion.
*/
export default function Login() {
  const navigate = useNavigate()
  const [step, setStep] = useState('start')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  const goToDashboard = () => navigate('/bookings')

  let card
  switch (step) {
    case 'password':
      card = (
        <PasswordStep
          email={email}
          onBack={() => setStep('start')}
          onForgot={() => setStep('reset')}
          onSuccess={goToDashboard}
        />
      )
      break
    case 'create':
      card = (
        <CreatePasswordStep
          email={email}
          onBack={() => setStep('start')}
          onSuccess={() => setStep('profile')}
        />
      )
      break
    case 'otp':
      card = <OtpStep phone={phone} onBack={() => setStep('start')} onSuccess={() => setStep('profile')} />
      break
    case 'reset':
    case 'inbox':
      card = (
        <ResetStep
          email={email}
          sent={step === 'inbox'}
          onBack={() => setStep(step === 'inbox' ? 'reset' : 'password')}
          onEdit={() => setStep('start')}
          onSend={() => setStep('inbox')}
          onBackToLogin={() => setStep('password')}
        />
      )
      break
    case 'profile':
      card = <Profile onDone={() => navigate('/website')} />
      break
    default:
      card = (
        <StartStep
          email={email}
          phone={phone}
          setEmail={setEmail}
          setPhone={setPhone}
          onEmailNext={(isExisting) => setStep(isExisting ? 'password' : 'create')}
          onPhoneNext={() => setStep('otp')}
        />
      )
  }

  return (
    <div className="login">
      <div className={`login__backdrop ${step === 'start' ? 'login__backdrop--light' : ''}`} aria-hidden="true">
        <Landing />
      </div>
      <div className={`login__overlay ${step === 'start' ? 'login__overlay--light' : ''}`}>{card}</div>
    </div>
  )
}
