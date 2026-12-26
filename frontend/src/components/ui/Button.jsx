import { LoaderCircle } from 'lucide-react'

export default function Button({
  type = 'button',
  variant = 'primary',
  isLoading = false,
  loadingLabel,
  children,
  ...props
}) {
  return (
    <button type={type} className={`button button--${variant}`} disabled={isLoading} {...props}>
      {isLoading ? (
        <>
          <LoaderCircle className="spin" size={18} aria-hidden="true" />
          {loadingLabel}
        </>
      ) : (
        children
      )}
    </button>
  )
}
