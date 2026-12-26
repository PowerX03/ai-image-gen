import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button.jsx'
import SocialLogin from './SocialLogin.jsx'

/** Shared frame of the login and signup forms. */
export default function AuthForm({
  title,
  subtitle,
  notice,
  submitLabel,
  loadingLabel,
  isLoading,
  onSubmit,
  footer,
  children,
}) {
  return (
    <div className="auth-form">
      <h1 className="auth-form__title">{title}</h1>
      <p className="auth-form__subtitle">{subtitle}</p>
      {notice}
      <form className="stack" onSubmit={onSubmit} noValidate>
        {children}
        <Button type="submit" isLoading={isLoading} loadingLabel={loadingLabel}>
          {submitLabel}
          <ArrowRight size={18} aria-hidden="true" />
        </Button>
      </form>
      <SocialLogin />
      <p className="auth-form__footer">{footer}</p>
    </div>
  )
}
