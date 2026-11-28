import axios from 'axios'

const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '')

const api = axios.create({
  baseURL: API_BASE,
})

function setAuthHeader(headers, token) {
  if (!headers) return
  if (typeof headers.set === 'function') {
    headers.set('Authorization', `Bearer ${token}`)
  } else {
    headers.Authorization = `Bearer ${token}`
  }
}

function clearAuthAndNotify() {
  localStorage.removeItem('civicmind_access')
  localStorage.removeItem('civicmind_refresh')
  localStorage.removeItem('civicmind_user')
  window.dispatchEvent(new Event('civicmind:auth-expired'))
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('civicmind_access')
  if (token) {
    setAuthHeader(config.headers, token)
  }
  return config
})

let isRefreshing = false
let refreshSubscribers = []

function onRefreshed(newToken) {
  refreshSubscribers.forEach((cb) => cb(newToken))
  refreshSubscribers = []
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config
    const url = original?.url || ''
    const isAuthEndpoint = url.includes('/auth/login') || url.includes('/auth/refresh') || url.includes('/auth/register')

    if (error.response?.status === 401 && original && !original._retry && !isAuthEndpoint) {
      const refresh = localStorage.getItem('civicmind_refresh')
      if (!refresh) {
        clearAuthAndNotify()
        return Promise.reject(error)
      }
      if (isRefreshing) {
        return new Promise((resolve) => {
          refreshSubscribers.push((token) => {
            setAuthHeader(original.headers, token)
            resolve(api(original))
          })
        })
      }
      original._retry = true
      isRefreshing = true
      try {
        const res = await axios.post(`${API_BASE}/auth/refresh/`, { refresh })
        const newAccess = res.data.access
        localStorage.setItem('civicmind_access', newAccess)
        if (res.data.refresh) {
          localStorage.setItem('civicmind_refresh', res.data.refresh)
        }
        onRefreshed(newAccess)
        setAuthHeader(original.headers, newAccess)
        return api(original)
      } catch (err) {
        clearAuthAndNotify()
        return Promise.reject(err)
      } finally {
        isRefreshing = false
      }
    }
    return Promise.reject(error)
  },
)

export default api
