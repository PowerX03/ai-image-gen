import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import AuthForm from '../components/auth/AuthForm.jsx'
import PlaceholderLink from '../components/auth/PlaceholderLink.jsx'
import Checkbox from '../components/ui/Checkbox.jsx'
import PasswordField from '../components/ui/PasswordField.jsx'
import TextField from '../components/ui/TextField.jsx'
import { useSession } from '../context/session.js'
import { useToast } from '../context/toast.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useForm } from '../hooks/useForm.js'
import { login } from '../services/auth.js'
import { validateLogin } from '../utils/validation.js'

const INITIAL_VALUES = { identifier: '', password: '', remember: false }

const demoNotice = (
  <div className="notice">
    <p className="notice__title">Demo Mode Active</p>
    <p>
      Username: <code>demo</code> Password: <code>demo123</code>
    </p>
  </div>
)

export default function LoginPage() {
  useDocumentTitle('Login - AI Image Generator')

  const [isLoading, setIsLoading] = useState(false)
  const { values, setValue, bind, check } = useForm(INITIAL_VALUES, validateLogin)
  const { signIn } = useSession()
  const showToast = useToast()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!check(event.currentTarget)) return

    setIsLoading(true)
    try {
      const session = await login({
        identifier: values.identifier.trim(),
        password: values.password,
      })
      signIn(session, { remember: values.remember })
      showToast(session.isDemo ? 'Login successful (Demo Mode)!' : 'Login successful!', 'success')
      navigate('/')
    } catch (error) {
      showToast(error.message, 'error')
      setIsLoading(false)
    }
  }

  return (
    <AuthForm
      title="Welcome Back"
      subtitle="Login to continue your creative journey"
      notice={demoNotice}
      submitLabel="Sign In"
      loadingLabel="Signing in..."
      isLoading={isLoading}
      onSubmit={handleSubmit}
      footer={
        <>
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="text-link">
            Sign up
          </Link>
        </>
      }
    >
      <TextField
        label="Email or username"
        type="text"
        placeholder="your@email.com"
        autoComplete="username"
        autoCapitalize="none"
        spellCheck={false}
        {...bind('identifier')}
      />
      <PasswordField
        label="Password"
        placeholder="Enter your password"
        autoComplete="current-password"
        {...bind('password')}
      />
      <div className="auth-form__options">
        <Checkbox
          name="remember"
          checked={values.remember}
          onChange={(checked) => setValue('remember', checked)}
        >
          Remember me
        </Checkbox>
        <PlaceholderLink>Forgot password?</PlaceholderLink>
      </div>
    </AuthForm>
  )
}
