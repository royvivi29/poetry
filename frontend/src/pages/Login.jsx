import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import { InputField, Button } from '../components/form/index.jsx'

const RULES = {
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    patternMessage: 'Enter a valid email address',
  },
  password: { required: true, minLength: 6 },
}

export default function Login() {
  const { login, isAuthenticated, loading, error } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated) navigate('/')
  }, [isAuthenticated, navigate])

  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit } =
    useForm({ email: '', password: '' }, RULES)

  const onSubmit = async (data) => {
    const success = await login(data.email, data.password)
    if (success) navigate('/')
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex flex-col justify-between w-2/5 border-r border-ink-800 p-14">
        <Link to="/" className="font-serif italic text-2xl text-paper-100">Monotype</Link>
        <div>
          <p className="font-serif text-5xl text-paper-100 leading-display mb-4">
            Welcome<br /><em className="text-vermillion">back.</em>
          </p>
          <p className="font-serif italic text-ink-500 text-base leading-literary">
            The words are waiting.
          </p>
        </div>
        <p className="text-2xs text-ink-700 font-mono tracking-widest2 uppercase">
          Short form literary platform
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-12">
            <Link to="/" className="font-serif italic text-xl text-paper-100">Monotype</Link>
          </div>

          <p className="text-2xs tracking-widest2 uppercase text-ink-500 font-mono mb-10">
            Sign in
          </p>

          {error && (
            <div className="mb-8 p-4 border-l-2 border-vermillion bg-vermillion/5">
              <p className="text-xs text-vermillion font-mono">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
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
              placeholder="••••••••"
              autoComplete="current-password"
            />

            <div className="mt-8 flex items-center gap-6">
              <Button type="submit" variant="primary" loading={loading || isSubmitting}>
                Sign in
              </Button>
              <Link
                to="/register"
                className="text-2xs tracking-widest2 uppercase text-ink-600 hover:text-paper-200 transition-colors font-mono"
              >
                Create account →
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}