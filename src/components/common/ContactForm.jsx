import React, { useState } from 'react';
import { Send } from 'lucide-react';
import api from '../../api/client';
import './ContactForm.css';

const ContactForm = () => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    role: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setError('Please fill in your name, phone and message.');
      return;
    }
    if (!form.role) {
      setError('Please select who you are.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/inquiries/contact', {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || null,
        role: form.role,
        message: form.message.trim()
      });
      setSuccess(true);
      setForm({ name: '', phone: '', email: '', role: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-form-card">
      <h3>Send an inquiry</h3>

      {success && (
        <div className="form-alert success">
          ✅ Your message has been sent! We'll get back to you soon.
        </div>
      )}
      {error && (
        <div className="form-alert error">
          {error}
        </div>
      )}

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Your name *</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Phone / WhatsApp *</label>
            <input
              type="tel"
              name="phone"
              placeholder="03XX XXXXXXX"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Email (optional)</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>I am a *</label>
          <select name="role" value={form.role} onChange={handleChange} required>
            <option value="" disabled>Select one</option>
            <option value="family">Family / Customer</option>
            <option value="owner">Venue Owner</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Message *</label>
          <textarea
            rows="5"
            name="message"
            value={form.message}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn-send-inquiry" disabled={loading}>
          {loading ? 'Sending...' : <>Send inquiry <Send size={16} /></>}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;