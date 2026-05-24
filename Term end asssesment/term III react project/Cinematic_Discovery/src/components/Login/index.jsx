import {useState} from 'react'
import {useNavigate, Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FiUser, FiMail, FiLock, FiLogIn, FiUserPlus, FiFilm, FiAlertCircle, FiCheckCircle} from 'react-icons/fi'

import './index.css'

const Login = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showSubmitError, setShowSubmitError] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const onChangeUsername = event => {
    setUsername(event.target.value)
  }

  const onChangeEmail = event => {
    setEmail(event.target.value)
  }

  const onChangePassword = event => {
    setPassword(event.target.value)
  }

  const toggleViewMode = () => {
    setIsLogin(!isLogin)
    setShowSubmitError(false)
    setErrorMsg('')
    setSuccessMsg('')
    setUsername('')
    setEmail('')
    setPassword('')
  }

  const renderUsernameField = () => (
    <div className="input-group-wrapper">
      <label htmlFor="username">Username</label>
      <div className="input-field-container">
        <FiUser className="input-field-icon" />
        <input
          id="username"
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={onChangeUsername}
          disabled={isLoading}
        />
      </div>
    </div>
  )

  const renderEmailField = () => (
    <div className="input-group-wrapper">
      <label htmlFor="email">Email Address</label>
      <div className="input-field-container">
        <FiMail className="input-field-icon" />
        <input
          id="email"
          type="email"
          placeholder="name@example.com"
          value={email}
          onChange={onChangeEmail}
          disabled={isLoading}
        />
      </div>
    </div>
  )

  const renderPasswordField = () => (
    <div className="input-group-wrapper">
      <label htmlFor="password">Password</label>
      <div className="input-field-container">
        <FiLock className="input-field-icon" />
        <input
          id="password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={onChangePassword}
          disabled={isLoading}
        />
      </div>
    </div>
  )

  const onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    setIsLoading(false)
    navigate('/', {replace: true})
  }

  const onSubmitFailure = message => {
    setIsLoading(false)
    setShowSubmitError(true)
    setErrorMsg(message)
  }

  const validateForm = () => {
    if (email === '') {
      setShowSubmitError(true)
      setErrorMsg('Email address is required.')
      return false
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setShowSubmitError(true)
      setErrorMsg('Please enter a valid email address.')
      return false
    }
    if (!isLogin && username.trim() === '') {
      setShowSubmitError(true)
      setErrorMsg('Username is required for registration.')
      return false
    }
    if (password === '') {
      setShowSubmitError(true)
      setErrorMsg('Password is required.')
      return false
    }
    if (password.length < 6) {
      setShowSubmitError(true)
      setErrorMsg('Password must be at least 6 characters long.')
      return false
    }
    return true
  }

  const submitForm = async event => {
    event.preventDefault()
    setShowSubmitError(false)
    setErrorMsg('')
    setSuccessMsg('')

    if (validateForm() === false) {
      return
    }

    setIsLoading(true)

    const userDetails = isLogin 
      ? {email, password} 
      : {username, email, password}

    const baseUrl = 'https://login-and-registration-58by.onrender.com/api/v1/user'
    const url = `${baseUrl}/${isLogin ? 'login' : 'register'}`

    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(url, options)
      const data = await response.json()

      if (response.ok === true && data.success !== false) {
        if (isLogin === true) {
          const token = data.token || data.jwtToken || data.jwt_token || (data.data && data.data.token) || 'authenticated_session_token'
          onSubmitSuccess(token)
        } else {
          setIsLoading(false)
          setSuccessMsg('Registration successful! Please sign in.')
          setIsLogin(true)
          setUsername('')
          setPassword('')
        }
      } else {
        onSubmitFailure(data.message || `Failed to ${isLogin ? 'sign in' : 'register'}. Please try again.`)
      }
    } catch (error) {
      console.error('Authentication Error:', error)
      onSubmitFailure('Network error. Please check your internet connection.')
    }
  }

  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="login-page-container">
      {/* Background Ambient Glows */}
      <div className="bg-glow bg-glow-primary" />
      <div className="bg-glow bg-glow-secondary" />

      <div className="login-card-wrapper glass-card">
        {/* Brand Header */}
        <div className="login-brand-header">
          <div className="brand-logo-circle">
            <FiFilm className="brand-logo-icon" />
          </div>
          <h2 className="brand-title">Cinematic</h2>
          <span className="brand-subtitle">Discovery Portal</span>
        </div>

        <h3 className="form-toggle-title">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h3>
        <p className="form-toggle-subtitle">
          {isLogin 
            ? 'Sign in to access your custom watchlists and explore top films.' 
            : 'Register to start compiling your ultimate movie experience.'
          }
        </p>

        {/* Notifications */}
        {showSubmitError && (
          <div className="auth-alert error-alert">
            <FiAlertCircle className="alert-icon" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="auth-alert success-alert">
            <FiCheckCircle className="alert-icon" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Form */}
        <form className="auth-form" onSubmit={submitForm}>
          {/* Username (Only for Register) */}
          {!isLogin && renderUsernameField()}

          {/* Email */}
          {renderEmailField()}

          {/* Password */}
          {renderPasswordField()}

          {/* Submit Button */}
          <button type="submit" className="auth-submit-btn" disabled={isLoading}>
            {isLoading ? (
              <span className="auth-loading-spinner" />
            ) : (
              <>
                {isLogin ? <FiLogIn /> : <FiUserPlus />}
                <span>{isLogin ? 'Sign In' : 'Sign Up'}</span>
              </>
            )}
          </button>
        </form>

        {/* Toggle Mode */}
        <div className="auth-toggle-footer">
          <span>
            {isLogin ? "Don't have an account?" : 'Already have an account?'}
          </span>
          <button type="button" className="auth-toggle-action-btn" onClick={toggleViewMode} disabled={isLoading}>
            {isLogin ? 'Create one here' : 'Sign in here'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login
