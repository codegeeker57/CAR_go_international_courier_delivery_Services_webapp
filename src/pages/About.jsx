import React, { useEffect } from 'react'
import './About.css'

const About = () => {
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

  return (
    <div className="about-page">
      <section className="about" id="about">
        <div className="container">
          <div className="section-title">
            <h2>About CAR-go</h2>
          </div>
          <div className="about-content animate">
            <p>Founded in 2025, CAR-go Courier Services has grown to become one of India's leading courier and logistics providers. With a commitment to speed, reliability, and customer satisfaction, we deliver millions of packages across India and worldwide every year.</p>
            <p>Our mission is to simplify logistics for businesses and individuals alike, offering tailored solutions that meet your unique needs. From same-day deliveries to international freight, we combine cutting-edge technology with a dedicated team to ensure your packages arrive on time, every time.</p>
          </div>
          <div className="about-grid">
            <div className="about-card animate">
              <h3>Our Vision</h3>
              <p>To be the most trusted courier service in India, delivering excellence through innovation and sustainability.</p>
            </div>
            <div className="about-card animate">
              <h3>Our Values</h3>
              <p>Integrity, efficiency, and customer focus drive everything we do, ensuring a seamless delivery experience.</p>
            </div>
            <div className="about-card animate">
              <h3>Our Network</h3>
              <p>With over 500 service centers across India and partnerships worldwide, we connect you to any destination.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About