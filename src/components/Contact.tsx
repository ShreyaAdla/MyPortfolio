import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const tempErrors: { name?: string; email?: string; message?: string } = {};
    if (!formState.name.trim()) tempErrors.name = 'Name is required';
    if (!formState.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formState.message.trim()) tempErrors.message = 'Message is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate secure API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-header">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-description">
          Let's discuss microservice pipelines, cloud architecture projects, or full-stack engineering roles.
        </p>
      </div>

      <div className="contact-grid">
        {/* Info Column (Spatial glass panel) */}
        <div className="contact-info glass-panel">
          <h3 className="contact-info-title">Contact Channels</h3>
          <p className="contact-info-subtitle">Feel free to reach out via email, phone, or connect on LinkedIn.</p>

          <div className="info-cards">
            <a href="mailto:shreyaadla@gmail.com" className="info-card">
              <div className="info-icon-wrapper">
                <Mail size={18} />
              </div>
              <div className="info-card-text">
                <span className="info-label">Email Address</span>
                <span className="info-value">shreyaadla@gmail.com</span>
              </div>
            </a>

            <a href="tel:+14142606827" className="info-card">
              <div className="info-icon-wrapper">
                <Phone size={18} />
              </div>
              <div className="info-card-text">
                <span className="info-label">Phone Number</span>
                <span className="info-value">+1 (414) 260-6827</span>
              </div>
            </a>

            <div className="info-card">
              <div className="info-icon-wrapper">
                <MapPin size={18} />
              </div>
              <div className="info-card-text">
                <span className="info-label">Preferred Location</span>
                <span className="info-value"> Virginia </span>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column (Spatial glass panel) */}
        <div className="contact-form-wrapper glass-panel">
          {isSubmitted ? (
            <div className="success-card">
              <CheckCircle size={48} className="success-icon" />
              <h3 className="success-title">Message Sent!</h3>
              <p className="success-description">
                Thank you for reaching out. Shreya has received your message and will respond shortly.
              </p>
              <button 
                onClick={() => setIsSubmitted(false)} 
                className="btn btn-outline btn-sm"
                style={{ padding: '8px 20px', borderRadius: '8px' }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="form-group">
                <label htmlFor="name" className="form-label">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleInputChange}
                  className={`form-input ${errors.name ? 'form-input-error' : ''}`}
                  placeholder="John Doe"
                  disabled={isSubmitting}
                />
                {errors.name && (
                  <span className="field-error">
                    <AlertCircle size={12} style={{ marginRight: '4px' }} />
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleInputChange}
                  className={`form-input ${errors.email ? 'form-input-error' : ''}`}
                  placeholder="john@example.com"
                  disabled={isSubmitting}
                />
                {errors.email && (
                  <span className="field-error">
                    <AlertCircle size={12} style={{ marginRight: '4px' }} />
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message Details</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formState.message}
                  onChange={handleInputChange}
                  className={`form-input form-textarea ${errors.message ? 'form-input-error' : ''}`}
                  placeholder="Tell me about your project or open position..."
                  disabled={isSubmitting}
                />
                {errors.message && (
                  <span className="field-error">
                    <AlertCircle size={12} style={{ marginRight: '4px' }} />
                    {errors.message}
                  </span>
                )}
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="btn-spinner" />
                    <span>Transmitting Data...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} style={{ marginRight: '8px' }} />
                    <span>Send Secure Message</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
