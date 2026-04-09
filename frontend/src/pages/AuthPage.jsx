import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiRequest } from '../api/client'

function AuthPage({ mode, onAuthSuccess }) {
  const isSignup = mode === 'signup'
  const navigate = useNavigate()
  const [formData, setFormData] = useState(isSignup ? { fullName: '', email: '', password: '' } : { email: '', password: '' })
  const [errorMessage, setErrorMessage] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    try {
      const path = isSignup ? '/auth/signup' : '/auth/signin'
      const data = await apiRequest(path, { method: 'POST', body: JSON.stringify(formData) })
      onAuthSuccess(data)
      navigate('/dashboard')
    } catch (error) {
      setErrorMessage(error.message || 'Something went wrong.')
    }
  }

  return (
    <main className="container page">
      <section className="panel auth-panel">
        <h1>{isSignup ? 'Create Account' : 'Sign In'}</h1>
        <form className="entity-form" onSubmit={handleSubmit}>
          {isSignup ? (
            <label>
              Full Name
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
            </label>
          ) : null}
          <label>
            Email
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input type="password" name="password" value={formData.password} onChange={handleChange} required />
          </label>
          {errorMessage ? <p className="error-text">{errorMessage}</p> : null}
          <button className="button primary-button" type="submit">{isSignup ? 'Create Account' : 'Sign In'}</button>
        </form>
        <p>
          {isSignup ? 'Already have an account?' : 'Need an account?'}{' '}
          <Link to={isSignup ? '/signin' : '/signup'}>{isSignup ? 'Sign in here' : 'Create one here'}</Link>
        </p>
      </section>
    </main>
  )
}

export default AuthPage
