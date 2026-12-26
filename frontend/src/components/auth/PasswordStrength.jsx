import { getPasswordStrength } from '../../utils/validation.js'

export default function PasswordStrength({ password }) {
  const { level, text } = getPasswordStrength(password)
  return (
    <div className="strength" data-level={level}>
      <div className="strength__bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <span className="strength__text" role="status">
        {text}
      </span>
    </div>
  )
}
