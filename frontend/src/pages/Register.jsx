import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import { InputField, Button } from '../components/form/index.jsx'

const RULES = {
  name: { required: true, minLength: 2, requiredMessage: 'Your name is required.' },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    patternMessage: 'Enter a valid email address',
  },
  password: { required: true, minLength: 8, requiredMessage: 'Password must be at least 8 characters.' },
  confirm: {
    required: true,
    custom: (val, all) => val !== all.password ? 'Passwords do not match' : null,
  },
}

export default function Register() {
  const { register, isAuthenticated, loading, error } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated) navigate('/')
  }, [isAuthenticated, navigate])

  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit } =
    useForm({ name: '', email: '', password: '', confirm: '' }, RULES)

  const onSubmit = async (data) => {
    const success = await register(data.name, data.email, data.password)
    if (success) navigate('/')
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex flex-col justify-between w-2/5 border-r border-ink-800 p-14">
        <Link to="/" className="font-serif italic text-2xl text-paper-100">Monotype</Link>
        <div>
          <p className="font-serif text-5xl text-paper-100 leading-display mb-4">
            Join us<br /><em className="text-vermillion">in the margin.</em>
          </p>
          <p className="font-serif italic text-ink-500 text-base leading-literary max-w-xs">
            Five hundred words. A universe of possibility.
          </p>
        </div>
        <p className="text-2xs text-ink-700 font-mono tracking-widest2 uppercase">
          Free to join. Always.
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-12">
            <Link to="/" className="font-serif italic text-xl text-paper-100">Monotype</Link>
          </div>

          <p className="text-2xs tracking-widest2 uppercase text-ink-500 font-mono mb-10">
            Create account
          </p>

          {error && (
            <div className="mb-8 p-4 border-l-2 border-vermillion bg-vermillion/5">
              <p className="text-xs text-vermillion font-mono">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <InputField
              label="Username"
              name="name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.name && errors.name}
              placeholder="letters, numbers, underscores only"
              autoComplete="username"
            />
            <InputField
              label="Email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.email && errors.email}
              placeholder="you@example.com"
              autoComplete="email"
            />
            <InputField
              label="Password"
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.password && errors.password}
              placeholder="At least 8 characters"
              autoComplete="new-password"
            />
            <InputField
              label="Confirm password"
              name="confirm"
              type="password"
              value={values.confirm}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.confirm && errors.confirm}
              placeholder="Repeat password"
              autoComplete="new-password"
            />

            <div className="mt-8 flex items-center gap-6">
              <Button type="submit" variant="primary" loading={loading || isSubmitting}>
                Join
              </Button>
              <Link
                to="/login"
                className="text-2xs tracking-widest2 uppercase text-ink-600 hover:text-paper-200 transition-colors font-mono"
              >
                Sign in →
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}