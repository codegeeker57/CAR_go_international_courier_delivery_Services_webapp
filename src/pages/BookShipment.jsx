import React, { useState } from 'react'
import './BookShipment.css'

const BookShipment = () => {
  const [formData, setFormData] = useState({
    senderName: '',
    senderPhone: '',
    senderEmail: '',
    senderAddress: '',
    senderAadhar: '',
    senderPan: '',
    senderLicense: '',
    receiverName: '',
    receiverPhone: '',
    receiverEmail: '',
    receiverAddress: '',
    weight: '',
    dimensions: '',
    description: '',
    serviceType: '',
    paymentAmount: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    upiId: '',
    terms: false
  })

  const [activePaymentTab, setActivePaymentTab] = useState('debit-card')
  const [errors, setErrors] = useState({})
  const [showTerms, setShowTerms] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [shipmentDetails, setShipmentDetails] = useState(null)

  const generateTrackingNumber = () => {
    const prefix = 'CG'
    const timestamp = Date.now().toString().slice(-8)
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
    return `${prefix}${timestamp}${random}`
  }

  const calculateEstimatedDelivery = (serviceType) => {
    const today = new Date()
    let deliveryDays = 3 // default

    switch (serviceType) {
      case 'express':
        deliveryDays = 1
        break
      case 'national':
        deliveryDays = 3
        break
      case 'international':
        deliveryDays = 7
        break
    }

    const deliveryDate = new Date(today)
    deliveryDate.setDate(today.getDate() + deliveryDays)
    return deliveryDate.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getServiceTypeName = (serviceType) => {
    switch (serviceType) {
      case 'national':
        return 'National Delivery'
      case 'international':
        return 'International Shipping'
      case 'express':
        return 'Express Delivery'
      default:
        return serviceType
    }
  }

  const getPaymentMethodName = (paymentTab) => {
    switch (paymentTab) {
      case 'debit-card':
        return 'Debit Card'
      case 'upi':
        return 'UPI'
      case 'cod':
        return 'Cash on Delivery'
      default:
        return paymentTab
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      })
    }
  }

  const validateForm = () => {
    const newErrors = {}

    // Required field validation
    if (!formData.senderName.trim()) newErrors.senderName = 'Sender name is required'
    if (!formData.receiverName.trim()) newErrors.receiverName = 'Receiver name is required'
    if (!formData.senderAddress.trim()) newErrors.senderAddress = 'Sender address is required'
    if (!formData.receiverAddress.trim()) newErrors.receiverAddress = 'Receiver address is required'
    if (!formData.weight) newErrors.weight = 'Weight is required'
    if (!formData.dimensions.trim()) newErrors.dimensions = 'Dimensions are required'
    if (!formData.serviceType) newErrors.serviceType = 'Service type is required'

    // Phone validation
    const phoneRegex = /^\+?\d{10,12}$/
    if (!phoneRegex.test(formData.senderPhone.replace(/\s/g, ''))) {
      newErrors.senderPhone = 'Invalid phone number (10-12 digits)'
    }
    if (!phoneRegex.test(formData.receiverPhone.replace(/\s/g, ''))) {
      newErrors.receiverPhone = 'Invalid phone number (10-12 digits)'
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.senderEmail)) {
      newErrors.senderEmail = 'Invalid email address'
    }
    if (formData.receiverEmail && !emailRegex.test(formData.receiverEmail)) {
      newErrors.receiverEmail = 'Invalid email address'
    }

    // Aadhar validation
    const aadharRegex = /^\d{12}$/
    if (!aadharRegex.test(formData.senderAadhar.replace(/\s/g, ''))) {
      newErrors.senderAadhar = 'Invalid Aadhar number (12 digits)'
    }

    // PAN validation
    const panRegex = /^[A-Z]{5}\d{4}[A-Z]{1}$/
    if (!panRegex.test(formData.senderPan.toUpperCase())) {
      newErrors.senderPan = 'Invalid PAN number (e.g., ABCDE1234F)'
    }

    // Terms validation
    if (!formData.terms) {
      newErrors.terms = 'You must agree to the terms and conditions'
    }

    // Payment validation based on active tab
    if (activePaymentTab === 'debit-card') {
      if (!formData.paymentAmount || parseFloat(formData.paymentAmount) <= 0) {
        newErrors.paymentAmount = 'Invalid payment amount'
      }
      const cardNumberRegex = /^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/
      if (!cardNumberRegex.test(formData.cardNumber.replace(/\s/g, ''))) {
        newErrors.cardNumber = 'Invalid card number (16 digits)'
      }
      const expiryDateRegex = /^(0[1-9]|1[0-2])\/\d{2}$/
      if (!expiryDateRegex.test(formData.expiryDate)) {
        newErrors.expiryDate = 'Invalid expiry date (MM/YY)'
      }
      const cvvRegex = /^\d{3}$/
      if (!cvvRegex.test(formData.cvv)) {
        newErrors.cvv = 'Invalid CVV (3 digits)'
      }
      if (!formData.cardholderName.trim()) {
        newErrors.cardholderName = 'Cardholder name is required'
      }
    }

    if (activePaymentTab === 'upi') {
      const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/
      if (formData.upiId && !upiRegex.test(formData.upiId)) {
        newErrors.upiId = 'Invalid UPI ID format'
      }
    }

    if (activePaymentTab === 'cod' && formData.serviceType === 'international') {
      newErrors.cod = 'Cash on Delivery is not available for International shipments'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      // Generate shipment details
      const trackingNumber = generateTrackingNumber()
      const bookingDate = new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
      const estimatedDelivery = calculateEstimatedDelivery(formData.serviceType)

      const details = {
        trackingNumber,
        bookingDate,
        estimatedDelivery,
        serviceType: getServiceTypeName(formData.serviceType),
        weight: formData.weight,
        dimensions: formData.dimensions,
        amount: activePaymentTab === 'cod' ? 'COD' : `₹${formData.paymentAmount}`,
        paymentMethod: getPaymentMethodName(activePaymentTab),
        senderName: formData.senderName,
        receiverName: formData.receiverName,
        senderAddress: formData.senderAddress,
        receiverAddress: formData.receiverAddress,
        senderPhone: formData.senderPhone,
        receiverPhone: formData.receiverPhone,
        senderEmail: formData.senderEmail,
        description: formData.description || 'No description provided'
      }

      setShipmentDetails(details)
      setShowSuccess(true)

      // Reset form
      setFormData({
        senderName: '',
        senderPhone: '',
        senderEmail: '',
        senderAddress: '',
        senderAadhar: '',
        senderPan: '',
        senderLicense: '',
        receiverName: '',
        receiverPhone: '',
        receiverEmail: '',
        receiverAddress: '',
        weight: '',
        dimensions: '',
        description: '',
        serviceType: '',
        paymentAmount: '',
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardholderName: '',
        upiId: '',
        terms: false
      })
      setActivePaymentTab('debit-card')
      setErrors({})
    }
  }

  const downloadReceipt = () => {
    if (!shipmentDetails) return

    const receiptContent = `
CAR-go Courier Services
=======================
SHIPMENT RECEIPT
=======================

Tracking Number: ${shipmentDetails.trackingNumber}
Booking Date: ${shipmentDetails.bookingDate}
Estimated Delivery: ${shipmentDetails.estimatedDelivery}

SERVICE DETAILS:
- Service Type: ${shipmentDetails.serviceType}
- Weight: ${shipmentDetails.weight} kg
- Dimensions: ${shipmentDetails.dimensions} cm
- Payment Method: ${shipmentDetails.paymentMethod}
- Amount: ${shipmentDetails.amount}

SENDER INFORMATION:
- Name: ${shipmentDetails.senderName}
- Phone: ${shipmentDetails.senderPhone}
- Email: ${shipmentDetails.senderEmail}
- Address: ${shipmentDetails.senderAddress}

RECEIVER INFORMATION:
- Name: ${shipmentDetails.receiverName}
- Phone: ${shipmentDetails.receiverPhone}
- Address: ${shipmentDetails.receiverAddress}

PACKAGE DESCRIPTION:
${shipmentDetails.description}

=======================
IMPORTANT NOTES:
- Keep this receipt for tracking purposes
- Contact us at +91 800 555 1234 for any queries
- Visit our website for real-time tracking updates
- Delivery times may vary due to weather or other factors

Thank you for choosing CAR-go!
Your trusted courier partner.
=======================

Generated on: ${new Date().toLocaleString('en-IN')}
    `

    const blob = new Blob([receiptContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `CAR-go_Receipt_${shipmentDetails.trackingNumber}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const acceptTerms = () => {
    setFormData({ ...formData, terms: true })
    setShowTerms(false)
  }

  const declineTerms = () => {
    setFormData({ ...formData, terms: false })
    setShowTerms(false)
  }

  return (
    <div className="book-shipment-page">
      <section className="booking">
        <div className="container booking-container animate">
          <div className="section-title">
            <h2>Book Your Shipment</h2>
          </div>
          <form onSubmit={handleSubmit} className="booking-form">
            {/* Sender Details */}
            <div className="form-section">
              <h3>Sender Details</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="sender-name">Full Name *</label>
                  <input 
                    type="text" 
                    id="sender-name" 
                    name="senderName" 
                    value={formData.senderName}
                    onChange={handleChange}
                    required 
                  />
                  {errors.senderName && <div className="error-message show">{errors.senderName}</div>}
                </div>
                <div className="form-group">
                  <label htmlFor="sender-phone">Phone Number *</label>
                  <input 
                    type="tel" 
                    id="sender-phone" 
                    name="senderPhone" 
                    value={formData.senderPhone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    required 
                  />
                  {errors.senderPhone && <div className="error-message show">{errors.senderPhone}</div>}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="sender-email">Registered Email *</label>
                  <input 
                    type="email" 
                    id="sender-email" 
                    name="senderEmail" 
                    value={formData.senderEmail}
                    onChange={handleChange}
                    placeholder="sender@example.com"
                    required 
                  />
                  {errors.senderEmail && <div className="error-message show">{errors.senderEmail}</div>}
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="sender-address">Address *</label>
                <textarea 
                  id="sender-address" 
                  name="senderAddress" 
                  rows="4" 
                  value={formData.senderAddress}
                  onChange={handleChange}
                  placeholder="Enter complete address with pincode"
                  required
                ></textarea>
                {errors.senderAddress && <div className="error-message show">{errors.senderAddress}</div>}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="sender-aadhar">Aadhar Number *</label>
                  <input 
                    type="text" 
                    id="sender-aadhar" 
                    name="senderAadhar" 
                    maxLength="12" 
                    placeholder="123456789012" 
                    value={formData.senderAadhar}
                    onChange={handleChange}
                    required 
                  />
                  {errors.senderAadhar && <div className="error-message show">{errors.senderAadhar}</div>}
                </div>
                <div className="form-group">
                  <label htmlFor="sender-pan">PAN Number *</label>
                  <input 
                    type="text" 
                    id="sender-pan" 
                    name="senderPan" 
                    maxLength="10" 
                    placeholder="ABCDE1234F" 
                    value={formData.senderPan}
                    onChange={handleChange}
                    style={{ textTransform: 'uppercase' }}
                    required 
                  />
                  {errors.senderPan && <div className="error-message show">{errors.senderPan}</div>}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="sender-license">Driving License Number</label>
                  <input 
                    type="text" 
                    id="sender-license" 
                    name="senderLicense" 
                    maxLength="16" 
                    placeholder="MH0120151234567" 
                    value={formData.senderLicense}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Receiver Details */}
            <div className="form-section">
              <h3>Receiver Details</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="receiver-name">Full Name *</label>
                  <input 
                    type="text" 
                    id="receiver-name" 
                    name="receiverName" 
                    value={formData.receiverName}
                    onChange={handleChange}
                    required 
                  />
                  {errors.receiverName && <div className="error-message show">{errors.receiverName}</div>}
                </div>
                <div className="form-group">
                  <label htmlFor="receiver-phone">Phone Number *</label>
                  <input 
                    type="tel" 
                    id="receiver-phone" 
                    name="receiverPhone" 
                    value={formData.receiverPhone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    required 
                  />
                  {errors.receiverPhone && <div className="error-message show">{errors.receiverPhone}</div>}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="receiver-email">Email</label>
                  <input 
                    type="email" 
                    id="receiver-email" 
                    name="receiverEmail" 
                    value={formData.receiverEmail}
                    onChange={handleChange}
                    placeholder="receiver@example.com"
                  />
                  {errors.receiverEmail && <div className="error-message show">{errors.receiverEmail}</div>}
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="receiver-address">Address *</label>
                <textarea 
                  id="receiver-address" 
                  name="receiverAddress" 
                  rows="4" 
                  value={formData.receiverAddress}
                  onChange={handleChange}
                  placeholder="Enter complete address with pincode"
                  required
                ></textarea>
                {errors.receiverAddress && <div className="error-message show">{errors.receiverAddress}</div>}
              </div>
            </div>

            {/* Package Details */}
            <div className="form-section">
              <h3>Package Details</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="weight">Weight (kg) *</label>
                  <input 
                    type="number" 
                    id="weight" 
                    name="weight" 
                    min="0" 
                    step="0.1" 
                    value={formData.weight}
                    onChange={handleChange}
                    placeholder="0.5"
                    required 
                  />
                  {errors.weight && <div className="error-message show">{errors.weight}</div>}
                </div>
                <div className="form-group">
                  <label htmlFor="dimensions">Dimensions (cm) *</label>
                  <input 
                    type="text" 
                    id="dimensions" 
                    name="dimensions" 
                    placeholder="L x W x H (e.g., 30 x 20 x 10)" 
                    value={formData.dimensions}
                    onChange={handleChange}
                    required 
                  />
                  {errors.dimensions && <div className="error-message show">{errors.dimensions}</div>}
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="description">Package Description</label>
                <textarea 
                  id="description" 
                  name="description" 
                  rows="4" 
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Brief description of package contents"
                ></textarea>
              </div>
            </div>

            {/* Service Type */}
            <div className="form-section">
              <h3>Service Type</h3>
              <div className="form-group">
                <label htmlFor="service-type">Select Service *</label>
                <select 
                  id="service-type" 
                  name="serviceType" 
                  value={formData.serviceType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="national">National Delivery (3-5 days)</option>
                  <option value="international">International Shipping (7-14 days)</option>
                  <option value="express">Express Delivery (1-2 days)</option>
                </select>
                {errors.serviceType && <div className="error-message show">{errors.serviceType}</div>}
              </div>
            </div>

            {/* Payment Options */}
            <div className="form-section">
              <h3>Payment Options</h3>
              <div className="payment-options">
                <h4>Choose Payment Method</h4>
                <div className="payment-tabs">
                  <div 
                    className={`payment-tab ${activePaymentTab === 'debit-card' ? 'active' : ''}`}
                    onClick={() => setActivePaymentTab('debit-card')}
                  >
                    Debit Card
                  </div>
                  <div 
                    className={`payment-tab ${activePaymentTab === 'upi' ? 'active' : ''}`}
                    onClick={() => setActivePaymentTab('upi')}
                  >
                    UPI
                  </div>
                  <div 
                    className={`payment-tab ${activePaymentTab === 'cod' ? 'active' : ''}`}
                    onClick={() => setActivePaymentTab('cod')}
                  >
                    Cash on Delivery
                  </div>
                </div>

                {/* Debit Card Content */}
                {activePaymentTab === 'debit-card' && (
                  <div className="payment-content active">
                    <div className="debit-card-form">
                      <div className="form-group">
                        <label htmlFor="payment-amount">Payment Amount (₹) *</label>
                        <input 
                          type="number" 
                          id="payment-amount" 
                          name="paymentAmount" 
                          min="0" 
                          step="0.01" 
                          placeholder="Enter amount" 
                          value={formData.paymentAmount}
                          onChange={handleChange}
                          required 
                        />
                        {errors.paymentAmount && <div className="error-message show">{errors.paymentAmount}</div>}
                      </div>
                      <div className="form-group">
                        <label htmlFor="card-number">Card Number *</label>
                        <input 
                          type="text" 
                          id="card-number" 
                          name="cardNumber"
                          placeholder="1234 5678 9012 3456" 
                          maxLength="19" 
                          value={formData.cardNumber}
                          onChange={handleChange}
                          required 
                        />
                        {errors.cardNumber && <div className="error-message show">{errors.cardNumber}</div>}
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label htmlFor="expiry-date">Expiry Date *</label>
                          <input 
                            type="text" 
                            id="expiry-date" 
                            name="expiryDate"
                            placeholder="MM/YY" 
                            maxLength="5" 
                            value={formData.expiryDate}
                            onChange={handleChange}
                            required 
                          />
                          {errors.expiryDate && <div className="error-message show">{errors.expiryDate}</div>}
                        </div>
                        <div className="form-group">
                          <label htmlFor="cvv">CVV *</label>
                          <input 
                            type="text" 
                            id="cvv" 
                            name="cvv"
                            placeholder="123" 
                            maxLength="3" 
                            value={formData.cvv}
                            onChange={handleChange}
                            required 
                          />
                          {errors.cvv && <div className="error-message show">{errors.cvv}</div>}
                        </div>
                      </div>
                      <div className="form-group">
                        <label htmlFor="cardholder-name">Cardholder Name *</label>
                        <input 
                          type="text" 
                          id="cardholder-name" 
                          name="cardholderName"
                          placeholder="John Doe" 
                          value={formData.cardholderName}
                          onChange={handleChange}
                          required 
                        />
                        {errors.cardholderName && <div className="error-message show">{errors.cardholderName}</div>}
                      </div>
                    </div>
                  </div>
                )}

                {/* UPI Content */}
                {activePaymentTab === 'upi' && (
                  <div className="payment-content active">
                    <div className="upi-details">
                      <p>Pay using your UPI ID or scan the QR code below.</p>
                      <div className="form-group">
                        <label htmlFor="upi-id">UPI ID</label>
                        <input 
                          type="text" 
                          id="upi-id" 
                          name="upiId"
                          placeholder="example@upi" 
                          value={formData.upiId}
                          onChange={handleChange}
                        />
                        {errors.upiId && <div className="error-message show">{errors.upiId}</div>}
                      </div>
                      <div className="qr-placeholder">QR Code Placeholder</div>
                    </div>
                  </div>
                )}

                {/* COD Content */}
                {activePaymentTab === 'cod' && (
                  <div className="payment-content active">
                    <div className="cod-details">
                      <p>Cash on Delivery is available for National and Express shipments with an additional fee of ₹50. Maximum COD amount: ₹10,000. Not available for International shipments due to customs regulations.</p>
                      {errors.cod && <div className="error-message show">{errors.cod}</div>}
                    </div>
                  </div>
                )}

                <p className="payment-security">We accept Visa, MasterCard, and RuPay. All transactions are secured with 256-bit SSL encryption.</p>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="terms-group">
              <input 
                type="checkbox" 
                id="terms" 
                name="terms" 
                checked={formData.terms}
                onChange={handleChange}
              />
              <label htmlFor="terms">I agree to the <span className="terms-link" onClick={() => setShowTerms(true)}>Terms and Conditions</span></label>
              {errors.terms && <div className="error-message show">{errors.terms}</div>}
            </div>

            <div className="text-center">
              <button type="submit" className="btn btn-primary">Book Shipment</button>
            </div>
          </form>
        </div>
      </section>

      {/* Terms and Conditions Modal */}
      {showTerms && (
        <div className="modal" onClick={(e) => e.target.className === 'modal' && setShowTerms(false)}>
          <div className="modal-content">
            <h2>Terms and Conditions</h2>
            <p>Welcome to CAR-go Courier Services. By registering and using our services, you agree to the following terms and conditions:</p>
            <h3>User Responsibilities</h3>
            <ul>
              <li>Provide accurate and complete information during registration and shipment booking.</li>
              <li>Ensure all packages comply with applicable laws and regulations, including proper packaging and labeling.</li>
              <li>Declare the correct value and contents of shipments to comply with customs and courier regulations.</li>
              <li>Pay all applicable fees and charges for services rendered.</li>
            </ul>
            <h3>Prohibited Items</h3>
            <ul>
              <li>Hazardous materials (e.g., flammable liquids, explosives, toxic substances).</li>
              <li>Illegal items, including narcotics, weapons, or counterfeit goods.</li>
              <li>Perishable goods without proper packaging or documentation.</li>
              <li>Valuables such as cash, jewelry, or precious metals unless pre-approved.</li>
            </ul>
            <h3>Company Restrictions</h3>
            <ul>
              <li>CAR-go reserves the right to inspect any package for compliance with regulations.</li>
              <li>Liability for loss or damage is limited to INR 5,000 per shipment unless additional insurance is purchased.</li>
              <li>Delivery timelines are estimates and may vary due to unforeseen circumstances (e.g., weather, customs delays).</li>
              <li>CAR-go is not responsible for delays or losses due to incorrect information provided by the user.</li>
            </ul>
            <h3>Account Usage</h3>
            <ul>
              <li>Users must maintain the confidentiality of their account credentials.</li>
              <li>Any misuse of the account, including unauthorized access, may result in termination.</li>
              <li>CAR-go reserves the right to suspend or terminate accounts for violation of these terms.</li>
            </ul>
            <p>By accepting these terms, you acknowledge that you have read and understood the conditions of service. For further details, contact us at <a href="mailto:info@car-go.com">info@car-go.com</a>.</p>
            <div className="modal-buttons">
              <button className="btn btn-decline" onClick={declineTerms}>Decline</button>
              <button className="btn btn-accept" onClick={acceptTerms}>Accept</button>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Success Modal with Shipment Details */}
      {showSuccess && shipmentDetails && (
        <div className="modal" onClick={(e) => e.target.className === 'modal' && setShowSuccess(false)}>
          <div className="modal-content shipment-success-modal">
            <div className="success-header">
              <div className="success-icon">✅</div>
              <h2>Shipment Booked Successfully!</h2>
              <p className="success-message">Your package has been scheduled for pickup</p>
            </div>
            
            <div className="shipment-details">
              <div className="tracking-section">
                <h3>📦 Tracking Information</h3>
                <div className="tracking-number">
                  <strong>Tracking Number: {shipmentDetails.trackingNumber}</strong>
                </div>
                <div className="booking-info">
                  <p><strong>Booking Date:</strong> {shipmentDetails.bookingDate}</p>
                  <p><strong>Estimated Delivery:</strong> {shipmentDetails.estimatedDelivery}</p>
                  <p><strong>Service Type:</strong> {shipmentDetails.serviceType}</p>
                </div>
              </div>

              <div className="package-info">
                <h3>📋 Package Details</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="label">Weight:</span>
                    <span className="value">{shipmentDetails.weight} kg</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Dimensions:</span>
                    <span className="value">{shipmentDetails.dimensions} cm</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Payment:</span>
                    <span className="value">{shipmentDetails.paymentMethod}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Amount:</span>
                    <span className="value">{shipmentDetails.amount}</span>
                  </div>
                </div>
              </div>

              <div className="contact-info">
                <h3>👥 Contact Details</h3>
                <div className="contact-grid">
                  <div className="contact-section">
                    <h4>Sender</h4>
                    <p><strong>{shipmentDetails.senderName}</strong></p>
                    <p>{shipmentDetails.senderPhone}</p>
                  </div>
                  <div className="contact-section">
                    <h4>Receiver</h4>
                    <p><strong>{shipmentDetails.receiverName}</strong></p>
                    <p>{shipmentDetails.receiverPhone}</p>
                  </div>
                </div>
              </div>

              <div className="important-notes">
                <h3>⚠️ Important Notes</h3>
                <ul>
                  <li>Keep your tracking number safe for future reference</li>
                  <li>Our team will contact you for pickup within 24 hours</li>
                  <li>You can track your shipment on our website</li>
                  <li>For any queries, call us at +91 800 555 1234</li>
                </ul>
              </div>
            </div>

            <div className="modal-buttons">
              <button className="btn btn-download" onClick={downloadReceipt}>
                📄 Download Receipt
              </button>
              <button className="btn btn-ok" onClick={() => setShowSuccess(false)}>
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BookShipment