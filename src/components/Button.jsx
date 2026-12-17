import './Button.css'

/*
  variant: "primary" (black) | "brand" (purple) | "muted" (grey, used when a step is incomplete)
  A disabled button uses the light grey "disabled" look from the design.
*/
export default function Button({ variant = 'primary', className = '', children, ...props }) {
  return (
    <button className={`btn btn--${variant} ${className}`} {...props}>
      {children}
    </button>
  )
}
