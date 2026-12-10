import React from 'react';
import { MapPin, Copy, Check } from 'lucide-react';
import './VenueLocation.css';

const VenueLocation = ({ venue }) => {
  if (!venue) return null;

  const [copied, setCopied] = React.useState(false);

  const copyAddress = () => {
    const full = [venue.address, venue.area, venue.city, venue.province].filter(Boolean).join(', ');
    navigator.clipboard.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="venue-location-section container">
      <span className="section-label">LOCATION</span>
      <h2 className="location-title">How to find us</h2>

      <div className="location-grid">
        <div className="location-details">
          <div className="loc-block">
            <small>FULL ADDRESS</small>
            <p>{venue.address || 'Address not provided'}</p>
          </div>
          <div className="loc-row">
            <div className="loc-block">
              <small>CITY</small>
              <p>{venue.city || '—'}</p>
            </div>
            <div className="loc-block">
              <small>AREA</small>
              <p>{venue.area || '—'}</p>
            </div>
          </div>
          {venue.postal_code && (
            <div className="loc-block">
              <small>POSTAL CODE</small>
              <p>{venue.postal_code}</p>
            </div>
          )}
          <button className="btn-copy-address" onClick={copyAddress}>
            {copied ? <><Check size={16}/> Copied</> : <><Copy size={16}/> Copy address</>}
          </button>
        </div>

        <div className="location-map-placeholder">
          <div className="map-icon-wrap"><MapPin size={24} /></div>
          <h3>Map coming soon</h3>
          <p>Use the address above to find the venue on Google Maps.</p>
          {venue.address && venue.city && (
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${venue.business_name}, ${venue.address}, ${venue.city}, ${venue.province}`
              )}`}
              target="_blank"
              rel="noreferrer"
              style={{
                marginTop: 16, padding: '10px 20px',
                background: 'var(--color-primary)', color: 'white',
                borderRadius: 'var(--border-radius-sm)',
                textDecoration: 'none', fontSize: '0.85rem', fontWeight: 600
              }}
            >
              Open in Google Maps →
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default VenueLocation;