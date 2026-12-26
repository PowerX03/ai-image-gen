const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Both validators return { fieldName: message } and are empty when the form is valid. */
export function validateLogin({ identifier, password }) {
  const errors = {}
  if (identifier.trim().length < 3) errors.identifier = 'Please enter a valid username or email'
  if (password.length < 6) errors.password = 'Password must be at least 6 characters'
  return errors
}

export function validateSignup({ firstName, lastName, email, password, confirmPassword, terms }) {
  const errors = {}
  if (!firstName.trim()) errors.firstName = 'First name is required'
  if (!lastName.trim()) errors.lastName = 'Last name is required'

  if (!email.trim()) errors.email = 'Email address is required'
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Please enter a valid email address'

  if (!password.trim()) errors.password = 'Password is required'
  else if (password.length < 8) errors.password = 'Password must be at least 8 characters'

  if (!confirmPassword) errors.confirmPassword = 'Please confirm your password'
  else if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match'

  if (!terms) errors.terms = 'Please accept the terms of service'
  return errors
}

export function getPasswordStrength(password) {
  if (!password) return { level: 0, text: 'Password strength' }

  const checks = [
    password.length >= 8,
    password.length >= 12,
    /[a-z]/.test(password),
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^a-zA-Z0-9]/.test(password),
  ]
  const score = checks.filter(Boolean).length

  if (score <= 2) return { level: 1, text: 'Weak password' }
  if (score <= 4) return { level: 2, text: 'Medium password' }
  return { level: 3, text: 'Strong password' }
}
