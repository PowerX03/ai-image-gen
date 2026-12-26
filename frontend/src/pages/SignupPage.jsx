import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import AuthForm from '../components/auth/AuthForm.jsx'
import PasswordStrength from '../components/auth/PasswordStrength.jsx'
import PlaceholderLink from '../components/auth/PlaceholderLink.jsx'
import Checkbox from '../components/ui/Checkbox.jsx'
import PasswordField from '../components/ui/PasswordField.jsx'
import TextField from '../components/ui/TextField.jsx'
import { useToast } from '../context/toast.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useForm } from '../hooks/useForm.js'
import { register } from '../services/auth.js'
import { validateSignup } from '../utils/validation.js'

const INITIAL_VALUES = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  terms: false,
}

export default function SignupPage() {
  useDocumentTitle('Sign Up - AI Image Generator')

  const [isLoading, setIsLoading] = useState(false)
  const { values, errors, setValue, bind, check } = useForm(INITIAL_VALUES, validateSignup)
  const showToast = useToast()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!check(event.currentTarget)) return

    setIsLoading(true)
    try {
      const { isDemo } = await register({
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        password: values.password,
      })
      showToast(
        `Account created successfully${isDemo ? ' (Demo Mode)' : ''}! Please sign in.`,
        'success',
      )
      navigate('/login')
    } catch (error) {
      showToast(error.message, 'error')
      setIsLoading(false)
    }
  }

  return (
    <AuthForm
      title="Create Account"
      subtitle="Start creating amazing AI artwork today"
      submitLabel="Create Account"
      loadingLabel="Creating account..."
      isLoading={isLoading}
      onSubmit={handleSubmit}
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="text-link">
            Sign in
          </Link>
        </>
      }
    >
      <div className="columns">
        <TextField
          label="First Name"
          placeholder="John"
          autoComplete="given-name"
          {...bind('firstName')}
        />
        <TextField
          label="Last Name"
          placeholder="Doe"
          autoComplete="family-name"
          {...bind('lastName')}
        />
      </div>
      <TextField
        label="Email Address"
        type="email"
        placeholder="your@email.com"
        autoComplete="email"
        {...bind('email')}
      />
      <div className="stack stack--tight">
        <PasswordField
          label="Password"
          placeholder="Create a strong password"
          autoComplete="new-password"
          {...bind('password')}
        />
        <PasswordStrength password={values.password} />
      </div>
      <PasswordField
        label="Confirm Password"
        placeholder="Confirm your password"
        autoComplete="new-password"
        {...bind('confirmPassword')}
      />
      <Checkbox
        name="terms"
        checked={values.terms}
        error={errors.terms}
        onChange={(checked) => setValue('terms', checked)}
      >
        I agree to the <PlaceholderLink>Terms of Service</PlaceholderLink> and{' '}
        <PlaceholderLink>Privacy Policy</PlaceholderLink>
      </Checkbox>
    </AuthForm>
  )
}
