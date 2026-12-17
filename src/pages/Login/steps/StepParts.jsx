import arrowLeft from '../../../assets/icon-arrow-left.svg'

// Small pieces shared by several login steps.

export function BackButton({ onClick }) {
  return (
    <button type="button" className="auth-card__back" onClick={onClick} aria-label="Go back">
      <img src={arrowLeft} alt="" width="16" height="16" />
    </button>
  )
}

export function EmailChip({ email, onEdit }) {
  return (
    <div className="email-chip">
      <span className="email-chip__value">{email}</span>
      <button type="button" className="email-chip__edit" onClick={onEdit}>
        Edit
      </button>
    </div>
  )
}

export function Heading({ title, subtitle }) {
  return (
    <div className="auth-card__heading">
      <h2 className="auth-card__title">{title}</h2>
      <p className="auth-card__subtitle">{subtitle}</p>
    </div>
  )
}
