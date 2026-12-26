import { CircleAlert } from 'lucide-react'

export default function FieldError({ id, children }) {
  return (
    <p id={id} className="field__error">
      <CircleAlert size={14} aria-hidden="true" />
      {children}
    </p>
  )
}
