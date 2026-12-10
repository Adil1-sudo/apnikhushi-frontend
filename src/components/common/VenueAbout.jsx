import React from 'react';
import { PhoneCall, MessageCircle, Send, ShieldCheck, Users, Building2 } from 'lucide-react';
import './VenueAbout.css';

const VenueAbout = ({ venue }) => {
  if (!venue) return null;

  const waNumber = (venue.whatsapp_number || venue.contact_phone || '')
    .replace(/\s/g, '')
    .replace(/^0/, '92');

  return (
    <section className="venue-about-section container">
      <div className="about-layout">
        <div className="about-main-content">
          <div className="about-header-area">
            <span className="section-label">ABOUT THE VENUE</span>
            <h2 className="about-title">
              Welcome to <span className="accent-text">{venue.business_name}</span>
            </h2>
            <p className="about-desc">
              {venue.short_description || 'This venue has not added a description yet.'}
            </p>
          </div>

          <div className="about-info-cards">
            <div className="info-card">
              <div className="info-icon-wrap"><Users size={20} /></div>
              <div>
                <h4>Guest capacity</h4>
                <strong>{venue.capacity ? `Up to ${venue.capacity} guests` : 'Not specified'}</strong>
                <p>Seated capacity varies by room arrangement.</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon-wrap"><Building2 size={20} /></div>
              <div>
                <h4>Setting</h4>
                <strong style={{ textTransform: 'capitalize' }}>
                  {venue.setting || 'Not specified'}
                </strong>
                <p>{venue.setting} arrangement.</p>
              </div>
            </div>
          </div>
        </div>

        <aside className="about-sidebar">
          <div className="booking-card">
            <div className="booking-card-header">
              <small>CONTACT THE VENUE</small>
              <div className="price-large">{venue.contact_phone}</div>
              {venue.contact_email && (
                <p className="price-note">{venue.contact_email}</p>
              )}
            </div>

            <div className="booking-actions">
              <a href={`tel:${venue.contact_phone}`} className="btn-book-action call">
                <PhoneCall size={18} /> Call now
              </a>
              {waNumber && (
                <a
                  href={`https://wa.me/${waNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-book-action whatsapp"
                >
                  <MessageCircle size={18} /> WhatsApp
                </a>
              )}
              <a href="#inquiry" className="btn-book-action inquiry">
                <Send size={18} /> Send inquiry
              </a>
            </div>

            <div className="booking-details">
              {venue.capacity && (
                <div className="detail-row"><span>Capacity</span> <strong>Up to {venue.capacity}</strong></div>
              )}
              {venue.setting && (
                <div className="detail-row"><span>Setting</span> <strong style={{ textTransform: 'capitalize' }}>{venue.setting}</strong></div>
              )}
              {venue.area && (
                <div className="detail-row"><span>Area</span> <strong>{venue.area}</strong></div>
              )}
              {venue.city && (
                <div className="detail-row"><span>City</span> <strong>{venue.city}</strong></div>
              )}
            </div>

            <div className="booking-footer">
              <ShieldCheck size={16} />
              <p>ApniKhushi connects you with the owner. Bookings are confirmed directly with the venue.</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default VenueAbout;