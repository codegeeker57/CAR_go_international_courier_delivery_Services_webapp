import React, { useState } from 'react'
import './Login.css'

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [resetData, setResetData] = useState({
    email: '',
    newPassword: '',
    confirmPassword: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleResetChange = (e) => {
    setResetData({
      ...resetData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSuccessMessage('Login successful!')
    setShowSuccess(true)
    setFormData({ email: '', password: '' })
  }

  const handleResetSubmit = (e) => {
    e.preventDefault()
    if (resetData.newPassword === resetData.confirmPassword) {
      setShowForgotPassword(false)
      setSuccessMessage('Password reset successfully!')
      setShowSuccess(true)
      setResetData({ email: '', newPassword: '', confirmPassword: '' })
    } else {
      alert('Passwords do not match!')
    }
  }

  return (
    <div className="login-page">
      <section className="login">
        <div className="container">
          <div className="section-title">
            <h2>Login to Your Account</h2>
          </div>
          <div className="login-form animate">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  placeholder="Enter your email" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input 
                  type="password" 
                  id="password" 
                  name="password"
                  placeholder="Enter your password" 
                  value={formData.password}
                  onChange={handleChange}
                  required 
                />
                <a onClick={() => setShowForgotPassword(true)}>Forgot Password?</a>
              </div>
              <button type="submit" className="btn">Login</button>
            </form>
            <div className="register-link">
              <p>Don't have an account? <a href="/register">Register here</a></p>
            </div>
          </div>
        </div>
      </section>

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div className="popup" onClick={(e) => e.target.className === 'popup' && setShowForgotPassword(false)}>
          <div className="popup-content">
            <span className="close-btn" onClick={() => setShowForgotPassword(false)}>&times;</span>
            <h3>Reset Your Password</h3>
            <form onSubmit={handleResetSubmit}>
              <div className="form-group">
                <label htmlFor="reset-email">Email Address</label>
                <input 
                  type="email" 
                  id="reset-email" 
                  name="email"
                  placeholder="Enter your email" 
                  value={resetData.email}
                  onChange={handleResetChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="new-password">New Password</label>
                <input 
                  type="password" 
                  id="new-password" 
                  name="newPassword"
                  placeholder="Enter new password" 
                  value={resetData.newPassword}
                  onChange={handleResetChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="confirm-password">Confirm Password</label>
                <input 
                  type="password" 
                  id="confirm-password" 
                  name="confirmPassword"
                  placeholder="Confirm new password" 
                  value={resetData.confirmPassword}
                  onChange={handleResetChange}
                  required 
                />
              </div>
              <button type="submit" className="btn">Reset Password</button>
            </form>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccess && (
        <div className="popup" onClick={(e) => e.target.className === 'popup' && setShowSuccess(false)}>
          <div className="popup-content">
            <span className="close-btn" onClick={() => setShowSuccess(false)}>&times;</span>
            <p className="success-message">{successMessage}</p>
            <button className="btn success-ok-btn" onClick={() => setShowSuccess(false)}>OK</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Login