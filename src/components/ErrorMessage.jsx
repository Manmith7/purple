import warningIcon from '../assets/icon-warning.svg'
import './ErrorMessage.css'

// Red warning line shown under a field when its value is wrong.
export default function ErrorMessage({ children }) {
  return (
    <p className="error-message" role="alert">
      <img src={warningIcon} alt="" width="14" height="14" />
      {children}
    </p>
  )
}
