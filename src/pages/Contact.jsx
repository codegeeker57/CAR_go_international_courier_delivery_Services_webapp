import React, { useState } from 'react'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const validateForm = () => {
    const newErrors = {}
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }

    // Phone validation
    const phoneRegex = /^\+?\d{10,12}$/
    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number format'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      alert('Message sent successfully!')
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      })
    }
  }

  return (
    <div className="contact-page">
      <section className="contact">
        <div className="container contact-container animate">
          <div className="section-title">
            <h2>Contact Us</h2>
          </div>
          <div className="contact-grid">
            <div className="contact-form">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                  />
                  {errors.email && <div className="error-message show">{errors.email}</div>}
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    value={formData.phone}
                    onChange={handleChange}
                    required 
                  />
                  {errors.phone && <div className="error-message show">{errors.phone}</div>}
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select 
                    id="subject" 
                    name="subject" 
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="tracking">Tracking Assistance</option>
                    <option value="booking">Booking Support</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="6" 
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <div className="text-center">
                  <button type="submit" className="btn btn-primary">Send Message</button>
                </div>
              </form>
            </div>
            <div className="contact-info">
              <h3>Get in Touch</h3>
              <ul>
                <li><i className="fas fa-map-marker-alt"></i> Mumbai Office: 123 Delivery St, Mumbai, MH, India</li>
                <li><i className="fas fa-map-marker-alt"></i> Nagpur Office: 456 Courier Rd, Nagpur, MH, India</li>
                <li><i className="fas fa-phone"></i> <a href="tel:+918005551234">+91 800 555 1234</a></li>
                <li><i className="fas fa-envelope"></i> <a href="mailto:info@car-go.com">info@car-go.com</a></li>
                <li><i className="fas fa-clock"></i> Mon-Fri: 8AM - 8PM</li>
              </ul>
            </div>
          </div>
          <div className="map-container">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.1160982328!2d72.74109999999999!3d19.082197999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sin!4v1698765432109" 
              allowFullScreen="" 
              loading="lazy"
            ></iframe>
            <p style={{textAlign: 'center', marginTop: '10px', color: '#666', fontSize: '0.9rem'}}>
              Map showing Mumbai and Nagpur locations (approximate view).
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact