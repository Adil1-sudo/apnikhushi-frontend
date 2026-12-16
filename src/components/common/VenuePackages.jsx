import React from 'react';
import { Users, Check, PhoneCall, MessageCircle } from 'lucide-react';
import './VenuePackages.css';

const VenuePackages = ({ packages = [], venue }) => {
  if (!packages.length) return null;

  const waNumber = (venue?.whatsapp_number || venue?.contact_phone || '')
    .replace(/\s/g, '')
    .replace(/^0/, '92');
  const phone = venue?.contact_phone || '';

  return (
    <section className="venue-packages-section container">
      <div className="packages-header">
        <div>
          <span className="section-label">PACKAGES & PRICING</span>
          <h2 className="packages-title">Choose your celebration</h2>
        </div>
      </div>

      <div className="packages-grid">
        {packages.map(pkg => {
          const isPopular = pkg.is_popular === 1;
          const priceUnit = (pkg.price_unit || 'per_head').replace('per_', '');

          const waMessage = encodeURIComponent(
            `Assalam-o-Alaikum, I'm interested in the "${pkg.name}" package (Rs ${pkg.price} ${priceUnit ? '/' + priceUnit : ''}) at ${venue?.business_name || 'your venue'}. Please share more details.`
          );

          return (
            <div className={`package-card ${isPopular ? 'popular' : ''}`} key={pkg.id}>
              {isPopular && <span className="popular-tag">MOST POPULAR</span>}
              <h3>{pkg.name}</h3>
              <div className="pkg-price">
                {pkg.price_unit === 'on_request' ? 'On request' : (
                  <>Rs {Number(pkg.price).toLocaleString()} <span>/{priceUnit}</span></>
                )}
              </div>
              {pkg.min_guests && pkg.max_guests && (
                <div className="pkg-capacity">
                  <Users size={14} /> {pkg.min_guests}–{pkg.max_guests} guests
                </div>
              )}
              {pkg.description && (
                <p className="pkg-description">{pkg.description}</p>
              )}
              <ul className="pkg-features">
                {(pkg.features || []).map((f, i) => (
                  <li key={i}><Check size={16} /> <span className="package_text">{f}</span></li>
                ))}
              </ul>

              <div className="pkg-actions">
                <a href={`tel:${phone}`} className="pkg-btn call">
                  <PhoneCall size={14} /> Call
                </a>
                {waNumber && (
                  <a
                    href={`https://wa.me/${waNumber}?text=${waMessage}`}
                    target="_blank"
                    rel="noreferrer"
                    className="pkg-btn whatsapp"
                  >
                    <MessageCircle size={14} /> WhatsApp
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="packages-note">
        Prices are per guest unless stated and may change by date, menu and décor. Final pricing is agreed directly with the venue owner.
      </p>
    </section>
  );
};

export default VenuePackages;