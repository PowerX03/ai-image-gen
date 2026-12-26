import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import Field from './Field.jsx'

export default function PasswordField({ label, error, ...props }) {
  const [isVisible, setIsVisible] = useState(false)
  const Icon = isVisible ? EyeOff : Eye

  return (
    <Field label={label} error={error}>
      {(fieldProps) => (
        <div className="password">
          <input
            className="input"
            type={isVisible ? 'text' : 'password'}
            {...fieldProps}
            {...props}
          />
          <button
            type="button"
            className="icon-button"
            aria-label={`Show ${label.toLowerCase()}`}
            aria-pressed={isVisible}
            onClick={() => setIsVisible((visible) => !visible)}
          >
            <Icon size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </Field>
  )
}
