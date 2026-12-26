import { CircleAlert, X } from 'lucide-react'

export default function Alert({ children, onDismiss }) {
  return (
    <div className="alert" role="alert">
      <CircleAlert size={18} aria-hidden="true" />
      <p>{children}</p>
      <button type="button" className="icon-button" onClick={onDismiss}>
        <X size={16} aria-hidden="true" />
        <span className="visually-hidden">Dismiss</span>
      </button>
    </div>
  )
}
