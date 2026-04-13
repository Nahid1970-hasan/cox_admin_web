import { api } from './client'

const loginPath = import.meta.env.VITE_LOGIN_PATH || '/api/users/login/'

export async function login({ username, email, password }) {
  const payload = {}
  if (typeof username === 'string' && username.trim()) payload.username = username.trim()
  if (typeof email === 'string' && email.trim()) payload.email = email.trim()
  payload.password = password || ''

  const { data } = await api.post(loginPath, payload)
  return data
}

export function saveAuthFromResponse(data) {
  // Supports common DRF/JWT shapes:
  // - { access, refresh }
  // - { token }
  // - { key }
  const token = data?.access || data?.token || data?.key || data?.auth_token
  if (token) localStorage.setItem('auth_token', token)

  const user = data?.user || data?.profile || null
  if (user) localStorage.setItem('auth_user', JSON.stringify(user))

  localStorage.setItem('auth', '1')
}

export function logout() {
  localStorage.removeItem('auth')
  localStorage.removeItem('auth_token')
  localStorage.removeItem('auth_user')
  localStorage.removeItem('auth_email')
  localStorage.removeItem('auth_remember')
}

