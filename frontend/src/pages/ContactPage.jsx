import React, { useState } from 'react';
import { submitContactForm } from '../services/api';
import '../styles/ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await submitContactForm(formData);
      setSubmitted(true);
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'General Inquiry',
        message: ''
      });

      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit form. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <header className="header">
        <div className="logo">
          <span className="logo-icon">✈</span>
          <span className="logo-text">Luxe Voyage</span>
        </div>
        <nav className="nav">
          <a href="/" className="nav-link">Home</a>
          <a href="/contact" className="nav-link active">Contact</a>
        </nav>
      </header>

      <div className="contact-container">
        <section className="contact-hero">
          <div className="contact-hero-content">
            <h1 className="contact-hero-title">
              Get in <span className="hero-gradient">Touch</span>
            </h1>
            <p className="contact-hero-subtitle">
              Have questions about your next adventure? We're here to help
            </p>
          </div>
          <div className="contact-hero-glow"></div>
        </section>

        <div className="contact-content-wrapper">
          <div className="contact-info-grid">
            <div className="contact-info-card">
              <div className="info-icon">📧</div>
              <h3 className="info-title">Email Us</h3>
              <p className="info-text">hello@luxevoyage.com</p>
            </div>

            <div className="contact-info-card">
              <div className="info-icon">📞</div>
              <h3 className="info-title">Call Us</h3>
              <p className="info-text">+1 (555) 123-4567</p>
            </div>

            <div className="contact-info-card">
              <div className="info-icon">📍</div>
              <h3 className="info-title">Visit Us</h3>
              <p className="info-text">New York, NY</p>
            </div>
          </div>

          <div className="contact-form-section">
            <div className="form-container">
              <h2 className="form-main-title">Send us a Message</h2>

              {submitted && (
                <div className="success-message">
                  <span className="success-icon">✓</span>
                  <div className="success-content">
                    <h3 className="success-title">Message Sent!</h3>
                    <p className="success-text">We'll respond within 24 hours.</p>
                  </div>
                </div>
              )}

              {error && (
                <div className="error-message">
                  <span className="error-icon">⚠</span>
                  <p className="error-text">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Subject *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="form-select"
                      required
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Booking Question">Booking Question</option>
                      <option value="Destination Info">Destination Info</option>
                      <option value="Partnership">Partnership</option>
                      <option value="Feedback">Feedback</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-textarea"
                    placeholder="Tell us about your travel plans..."
                    rows="6"
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  className="contact-submit-btn"
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">Luxe Voyage</h3>
            <p className="footer-text">Your gateway to extraordinary travel</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 Luxe Voyage. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;