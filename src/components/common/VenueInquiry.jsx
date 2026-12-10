import React, { useState } from 'react';
import { Send, ShieldCheck, PhoneCall, MessageCircle, Calendar, Users } from 'lucide-react';
import api from '../../api/client';
import './VenueInquiry.css';

const VenueInquiry = ({ venueId }) => {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', eventDate: '', guests: '', message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);
    try {
      await api.post('/inquiries', {
        venue_id: venueId,
        customer_name: form.name,
        customer_phone: form.phone,
        customer_email: form.email || null,
        event_date: form.eventDate || null,
        guests_count: form.guests ? Number(form.guests) : null,
        message: form.message
      });
      setSuccess(true);
      setForm({ name: '', phone: '', email: '', eventDate: '', guests: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send inquiry');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="inquiry" className="venue-inquiry-section container">
      <span className="section-label">CONTACT THE VENUE</span>
      <h2 className="inquiry-title">Send an inquiry</h2>
      <p className="inquiry-desc">
        Your message goes straight to the venue owner, who will contact you with details.
        Sending an inquiry is <strong>not a booking</strong> and does not reserve a date.
      </p>

      {success && (
        <div style={{ background: '#E6F4EA', color: '#287A52', padding: '12px 16px', borderRadius: 8, marginBottom: 16, fontSize: '0.9rem' }}>
          ✅ Your inquiry has been sent! The venue owner will reach out soon.
        </div>
      )}
      {error && (
        <div style={{ background: '#FEE2E2', color: '#B42318', padding: '12px 16px', borderRadius: 8, marginBottom: 16, fontSize: '0.9rem' }}>
          {error}
        </div>
      )}

      <div className="inquiry-form-card">
        <form className="inquiry-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>YOUR NAME *</label>
              <input
                type="text"
                placeholder="e.g. Ayesha Khan"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>PHONE NUMBER *</label>
              <input
                type="tel"
                placeholder="0300 1234567"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>EMAIL (optional)</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>EVENT DATE (optional)</label>
              <div className="input-icon-wrap">
                <Calendar size={16} className="input-icon" />
                <input
                  type="date"
                  value={form.eventDate}
                  onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>EXPECTED GUESTS (optional)</label>
            <div className="input-icon-wrap">
              <Users size={16} className="input-icon" />
              <input
                type="number"
                placeholder="e.g. 450"
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>MESSAGE *</label>
            <textarea
              rows="4"
              placeholder="Tell the owner about your event — function type (Mehndi, Barat, Walima), menu preferences, décor ideas…"
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </div>

          <div className="form-footer">
            <div className="form-privacy">
              <ShieldCheck size={16} />
              <p>Your details are shared only with this venue. This is an inquiry, not a confirmed booking.</p>
            </div>
            <button type="submit" className="btn-submit-inquiry" disabled={loading}>
              <Send size={16} /> {loading ? 'Sending...' : 'Send inquiry'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default VenueInquiry;