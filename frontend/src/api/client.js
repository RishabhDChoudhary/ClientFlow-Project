const API_BASE_URL = 'http://127.0.0.1:5000/api'

function getHeaders(hasBody = false) {
  const token = localStorage.getItem('clientflow_token')
  const headers = {}
  if (hasBody) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`
  return headers
}

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...getHeaders(Boolean(options.body)),
      ...(options.headers || {}),
    },
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw data
  return data
}
