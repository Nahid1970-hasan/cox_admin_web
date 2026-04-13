import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login as loginApi, saveAuthFromResponse } from '../api/auth'
import '../components/css/login.css'
import logo from '../assets/img/logo.jpeg'

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function getErrorMessage(err) {
  const data = err?.response?.data
  if (!data) return err?.message || 'Login failed.'
  if (typeof data === 'string') return data
  if (typeof data?.detail === 'string') return data.detail
  if (typeof data?.message === 'string') return data.message
  if (typeof data?.error === 'string') return data.error
  if (Array.isArray(data?.non_field_errors) && data.non_field_errors[0])
    return String(data.non_field_errors[0])

  for (const key of Object.keys(data)) {
    const v = data[key]
    if (Array.isArray(v) && v[0]) return String(v[0])
    if (typeof v === 'string') return v
  }

  return err?.message || 'Login failed.'
}

export default function Login() {
  const navigate = useNavigate()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  useEffect(() => {
    if (localStorage.getItem('auth') === '1') {
      navigate('/dashboard', { replace: true })
    }
  }, [navigate])

  const canSubmit = useMemo(() => {
    if (!identifier.trim() || !password) return false
    if (status.type === 'loading') return false
    return true
  }, [identifier, password, status.type])

  async function doLogin() {
    const id = identifier.trim()

    if (!id) {
      setStatus({ type: 'error', message: 'Enter your email or username.' })
      return false
    }
    if (!password) {
      setStatus({ type: 'error', message: 'Enter your password.' })
      return false
    }

    try {
      setStatus({ type: 'loading', message: 'Signing in…' })
      const looksLikeEmail = isValidEmail(id)
      const data = await loginApi({
        email: looksLikeEmail ? id.toLowerCase() : undefined,
        username: looksLikeEmail ? undefined : id,
        password,
      })
      saveAuthFromResponse(data)

      if (looksLikeEmail) localStorage.setItem('auth_email', id.toLowerCase())

      setStatus({ type: 'success', message: 'Signed in.' })
      return true
    } catch (err) {
      setStatus({ type: 'error', message: getErrorMessage(err) })
      return false
    }
  }

  async function onSubmit(e) {
    e.preventDefault()
    const ok = await doLogin()
    if (ok) navigate('/dashboard', { replace: true })
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-layout">
          <div className="login-illustration" aria-hidden="true">
            <span className="login-shape login-shape--circle-top-left" />
            <span className="login-shape login-shape--triangle-mid-left" />
            <span className="login-shape login-shape--triangle-top-right" />
            <span className="login-shape login-shape--circle-bottom-right" />
            <span className="login-shape login-shape--triangle-bottom-left" />

            <div className="login-illustration-center">
              <img className="login-illustration-logo" src={logo} alt="" />
            </div>
          </div>

          <div className="login-form-section">
            <h1 className="login-title">Cox's Web Solutions</h1>

            <form className="login-form" onSubmit={onSubmit}>
              <div className="login-form-group">
                <div className="login-input-wrap">
                  <span className="login-input-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <input
                    className="login-input"
                    type="text"
                    autoComplete="username"
                    placeholder="Username"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    onFocus={() => status.type === 'error' && setStatus({ type: 'idle', message: '' })}
                    required
                  />
                </div>
              </div>

              <div className="login-form-group">
                <div className="login-input-wrap">
                  <span className="login-input-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M17 11V7a5 5 0 0 0-10 0v4"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M5 11h14v10H5V11Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <input
                    className="login-input"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => status.type === 'error' && setStatus({ type: 'idle', message: '' })}
                    required
                  />
                </div>
              </div>

              {status.type !== 'idle' ? (
                <div
                  className={`login-alert ${status.type === 'error' ? '' : 'login-alert--ok'}`}
                  role={status.type === 'error' ? 'alert' : 'status'}
                >
                  {status.message}
                </div>
              ) : null}

              <button className="login-btn-submit" type="submit" disabled={!canSubmit}>
                {status.type === 'loading' ? 'LOGGING IN…' : 'LOGIN'}
              </button>

              <p className="login-forgot">
                <button
                  type="button"
                  className="login-link"
                  onClick={() => setStatus({ type: 'idle', message: 'Password reset not wired yet.' })}
                >
                  Forgot Username / Password?
                </button>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
