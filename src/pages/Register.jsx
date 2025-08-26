import React, { useState } from 'react'
import './Register.css'

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false
  })
  const [showTerms, setShowTerms] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.terms) {
      alert('You must agree to the Terms and Conditions to register.')
      return
    }

    if (formData.password === formData.confirmPassword) {
      setSuccessMessage('Registration successful!')
      setShowSuccess(true)
      setFormData({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        terms: false
      })
    } else {
      alert('Passwords do not match!')
    }
  }

  return (
    <div className="register-page">
      <section className="register">
        <div className="container">
          <div className="section-title">
            <h2>Create Your Account</h2>
          </div>
          <div className="register-form animate">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="full-name">Full Name</label>
                <input 
                  type="text" 
                  id="full-name" 
                  name="fullName"
                  placeholder="Enter your full name" 
                  value={formData.fullName}
                  onChange={handleChange}
                  required 
                />
              </div>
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
              </div>
              <div className="form-group">
                <label htmlFor="confirm-password">Confirm Password</label>
                <input 
                  type="password" 
                  id="confirm-password" 
                  name="confirmPassword"
                  placeholder="Confirm your password" 
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group checkbox">
                <input 
                  type="checkbox" 
                  id="terms" 
                  name="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                  required 
                />
                <label htmlFor="terms">I agree to the <a onClick={() => setShowTerms(true)}>Terms and Conditions</a></label>
              </div>
              <button type="submit" className="action-btn">Register</button>
            </form>
            <div className="login-link">
              <p>Already have an account? <a href="/login">Login here</a></p>
            </div>
          </div>
        </div>
      </section>

      {/* Terms and Conditions Modal */}
      {showTerms && (
        <div className="popup" onClick={(e) => e.target.className === 'popup' && setShowTerms(false)}>
          <div className="popup-content">
            <span className="close-btn" onClick={() => setShowTerms(false)}>×</span>
            <h3>Terms and Conditions</h3>
            <p>Welcome to CAR-go Courier Services. By registering and using our services, you agree to the following terms and conditions:</p>
            <h4>User Responsibilities</h4>
            <ul>
              <li>Provide accurate and complete information during registration and shipment booking.</li>
              <li>Ensure all packages comply with applicable laws and regulations, including proper packaging and labeling.</li>
              <li>Declare the correct value and contents of shipments to comply with customs and courier regulations.</li>
              <li>Pay all applicable fees and charges for services rendered.</li>
            </ul>
            <h4>Prohibited Items</h4>
            <ul>
              <li>Hazardous materials (e.g., flammable liquids, explosives, toxic substances).</li>
              <li>Illegal items, including narcotics, weapons, or counterfeit goods.</li>
              <li>Perishable goods without proper packaging or documentation.</li>
              <li>Valuables such as cash, jewelry, or precious metals unless pre-approved.</li>
            </ul>
            <h4>Company Restrictions</h4>
            <ul>
              <li>CAR-go reserves the right to inspect any package for compliance with regulations.</li>
              <li>Liability for loss or damage is limited to INR 5,000 per shipment unless additional insurance is purchased.</li>
              <li>Delivery timelines are estimates and may vary due to unforeseen circumstances (e.g., weather, customs delays).</li>
              <li>CAR-go is not responsible for delays or losses due to incorrect information provided by the user.</li>
            </ul>
            <h4>Account Usage</h4>
            <ul>
              <li>Users must maintain the confidentiality of their account credentials.</li>
              <li>Any misuse of the account, including unauthorized access, may result in termination.</li>
              <li>CAR-go reserves the right to suspend or terminate accounts for violation of these terms.</li>
            </ul>
            <p>By accepting these terms, you acknowledge that you have read and understood the conditions of service. For further details, contact us at <a href="/contact">info@car-go.com</a>.</p>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccess && (
        <div className="popup" onClick={(e) => e.target.className === 'popup' && setShowSuccess(false)}>
          <div className="popup-content">
            <span className="close-btn" onClick={() => setShowSuccess(false)}>×</span>
            <p className="success-message">{successMessage}</p>
            <button className="success-btn" onClick={() => setShowSuccess(false)}>OK</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Register