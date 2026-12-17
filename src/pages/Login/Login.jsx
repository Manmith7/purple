import { useNavigate } from 'react-router-dom'
import './Login.css'

// Placeholder: will be rebuilt to match the Figma login screen.
export default function Login() {
  const navigate = useNavigate()
  return (
    <main className="login">
      <h1>Login</h1>
      <button onClick={() => navigate('/booking')}>Continue</button>
    </main>
  )
}
