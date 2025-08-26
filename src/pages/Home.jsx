import React, { useState, useEffect } from 'react'
import './Home.css'

const Home = () => {
  const [trackingNumber, setTrackingNumber] = useState('')
  const [showResults, setShowResults] = useState(false)

  useEffect(() => {
    const animateOnScroll = () => {
      const elements = document.querySelectorAll('.animate')
      elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top
        const screenPosition = window.innerHeight / 1.3
        if (elementPosition < screenPosition) {
          element.style.opacity = 1
        }
      })
    }

    window.addEventListener('scroll', animateOnScroll)
    window.addEventListener('load', animateOnScroll)

    return () => {
      window.removeEventListener('scroll', animateOnScroll)
      window.removeEventListener('load', animateOnScroll)
    }
  }, [])

  const handleTrack = () => {
    if (trackingNumber) {
      setShowResults(true)
      document.getElementById('results').scrollIntoView({ behavior: 'smooth' })
    } else {
      alert('Please enter a tracking number')
    }
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="container hero-content animate">
          <h2>Fast & Reliable Courier Services Across India</h2>
          <p>Delivering your packages with speed and care. Local and international shipping solutions tailored to your needs.</p>
          <div className="hero-buttons">
            <a href="#tracking" className="btn btn-primary" onClick={() => scrollToSection('tracking')}>Track Your Shipment</a>
            <a href="/book-shipment" className="btn btn-secondary">Book a Shipment</a>
            <a href="#services" className="btn btn-secondary" onClick={() => scrollToSection('services')}>Our Services</a>
          </div>
        </div>
      </section>

      {/* Tracking Section */}
      <section className="tracking" id="tracking">
        <div className="container">
          <div className="section-title">
            <h2>Track Your Shipment</h2>
          </div>
          <div className="tracking-form">
            <div className="form-group">
              <label htmlFor="tracking-number">Enter Tracking Number</label>
              <input 
                type="text" 
                id="tracking-number" 
                placeholder="e.g. CG123456789"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
              />
            </div>
            <button className="btn btn-primary" onClick={handleTrack}>Track Now</button>
          </div>
        </div>
      </section>

      {/* Tracking Results */}
      {showResults && (
        <section className="tracking-results" id="results">
          <div className="container">
            <div className="results-container">
              <h3>Shipment Status: <span id="status-text">In Transit</span></h3>
              <p>Tracking Number: <strong>CG123456789</strong></p>
              <div className="status-bar">
                <div className="status-step active">
                  <div className="status-dot"><i className="fas fa-check"></i></div>
                  <div className="status-label">Order Received</div>
                </div>
                <div className="status-step active">
                  <div className="status-dot"><i className="fas fa-check"></i></div>
                  <div className="status-label">Processing</div>
                </div>
                <div className="status-step active">
                  <div className="status-dot"><i className="fas fa-shipping-fast"></i></div>
                  <div className="status-label">In Transit</div>
                </div>
                <div className="status-step">
                  <div className="status-dot"><i className="fas fa-truck"></i></div>
                  <div className="status-label">Out for Delivery</div>
                </div>
                <div className="status-step">
                  <div className="status-dot"><i className="fas fa-home"></i></div>
                  <div className="status-label">Delivered</div>
                </div>
              </div>
              <div className="status-details">
                <h4>Latest Update</h4>
                <p><i className="fas fa-map-marker-alt"></i> Package departed from Mumbai Distribution Center - June 10, 2025, 10:30 AM</p>
                <p><i className="fas fa-clock"></i> Estimated Delivery: June 12, 2025 by 8:00 PM</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Services Section */}
      <section className="services" id="services">
        <div className="container">
          <div className="section-title">
            <h2>Our Services</h2>
          </div>
          <div className="services-grid">
            <div className="service-card animate">
              <div className="service-icon">
                <i className="fas fa-truck"></i>
              </div>
              <div className="service-content">
                <h3>National Delivery</h3>
                <p>Fast and reliable delivery services within India. Guaranteed next-day delivery to major cities.</p>
                <a href="/book-shipment" className="btn btn-secondary">Book Now</a>
              </div>
            </div>
            <div className="service-card animate">
              <div className="service-icon">
                <i className="fas fa-globe-americas"></i>
              </div>
              <div className="service-content">
                <h3>International Shipping</h3>
                <p>Global delivery solutions with competitive rates. We handle customs clearance for you.</p>
                <a href="/book-shipment" className="btn btn-secondary">Book Now</a>
              </div>
            </div>
            <div className="service-card animate">
              <div className="service-icon">
                <i className="fas fa-gift"></i>
              </div>
              <div className="service-content">
                <h3>Express Delivery</h3>
                <p>Urgent shipments delivered within 24 hours. Priority handling and real-time tracking.</p>
                <a href="/book-shipment" className="btn btn-secondary">Book Now</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-title">
            <h2>How It Works</h2>
          </div>
          <div className="steps">
            <div className="step animate">
              <div className="step-number">1</div>
              <h3>Book a Shipment</h3>
              <p>Schedule a pickup or drop off your package at our nearest location.</p>
            </div>
            <div className="step animate">
              <div className="step-number">2</div>
              <h3>Package Processing</h3>
              <p>We securely process and prepare your package for shipping.</p>
            </div>
            <div className="step animate">
              <div className="step-number">3</div>
              <h3>In Transit</h3>
              <p>Your package is on the way with real-time tracking updates.</p>
            </div>
            <div className="step animate">
              <div className="step-number">4</div>
              <h3>Delivery</h3>
              <p>Package arrives safely at its destination with signature confirmation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing" id="pricing">
        <div className="container">
          <div className="section-title">
            <h2>Delivery Pricing</h2>
          </div>
          <div className="pricing-grid">
            <div className="pricing-card animate">
              <div className="pricing-header">
                <h3>National</h3>
              </div>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Weight Range</th>
                    <th>Price (INR)</th>
                    <th>Delivery Time</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>2-5 kg</td>
                    <td>₹800</td>
                    <td>2-3 days</td>
                  </tr>
                  <tr>
                    <td>5-10 kg</td>
                    <td>₹1200</td>
                    <td>2-3 days</td>
                  </tr>
                  <tr>
                    <td>10-20 kg</td>
                    <td>₹2000</td>
                    <td>3-4 days</td>
                  </tr>
                  <tr>
                    <td>20-40 kg</td>
                    <td>₹3500</td>
                    <td>3-5 days</td>
                  </tr>
                </tbody>
              </table>
              <ul className="pricing-features">
                <li>Online Tracking</li>
                <li>Free Pickup</li>
                <li>Signature Confirmation</li>
              </ul>
              <div className="pricing-footer">
                <a href="/book-shipment" className="btn btn-primary">Book Now</a>
              </div>
            </div>
            <div className="pricing-card animate">
              <div className="pricing-header">
                <h3>International</h3>
              </div>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Weight Range</th>
                    <th>Price (INR)</th>
                    <th>Delivery Time</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>2-5 kg</td>
                    <td>₹2500</td>
                    <td>5-7 days</td>
                  </tr>
                  <tr>
                    <td>5-10 kg</td>
                    <td>₹4000</td>
                    <td>5-7 days</td>
                  </tr>
                  <tr>
                    <td>10-20 kg</td>
                    <td>₹6500</td>
                    <td>7-10 days</td>
                  </tr>
                  <tr>
                    <td>20-40 kg</td>
                    <td>₹10000</td>
                    <td>7-12 days</td>
                  </tr>
                </tbody>
              </table>
              <ul className="pricing-features">
                <li>Real-time Tracking</li>
                <li>Customs Handling</li>
                <li>Insurance Included</li>
              </ul>
              <div className="pricing-footer">
                <a href="/book-shipment" className="btn btn-primary">Book Now</a>
              </div>
            </div>
            <div className="pricing-card animate">
              <div className="pricing-header">
                <h3>Express</h3>
              </div>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Weight Range</th>
                    <th>Price (INR)</th>
                    <th>Delivery Time</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>2-5 kg</td>
                    <td>₹1800</td>
                    <td>1-2 days</td>
                  </tr>
                  <tr>
                    <td>5-10 kg</td>
                    <td>₹2500</td>
                    <td>1-2 days</td>
                  </tr>
                  <tr>
                    <td>10-20 kg</td>
                    <td>₹4000</td>
                    <td>2-3 days</td>
                  </tr>
                  <tr>
                    <td>20-40 kg</td>
                    <td>₹6000</td>
                    <td>2-3 days</td>
                  </tr>
                </tbody>
              </table>
              <ul className="pricing-features">
                <li>Priority Handling</li>
                <li>24/7 Support</li>
                <li>Money-back Guarantee</li>
              </ul>
              <div className="pricing-footer">
                <a href="/book-shipment" className="btn btn-primary">Book Now</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home