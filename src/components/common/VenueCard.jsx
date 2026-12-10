import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, ArrowRight } from 'lucide-react';
import { UPLOADS_URL } from '../../api/client';
import './VenueCard.css';

const VenueCard = ({ venue }) => {
  if (!venue) return null;

  const typeLabel = {
    marquee: 'Marquee',
    banquet_hall: 'Banquet Hall',
    marriage_hall: 'Marriage Hall',
    lawn: 'Lawn',
    other: 'Venue'
  }[venue.business_type] || 'Venue';

  return (
    <div className="venue-card">
      <div className="venue-image-wrap">
        <img
          src={venue.cover_image ? UPLOADS_URL + venue.cover_image : 'https://via.placeholder.com/400x300?text=No+Image'}
          alt={venue.business_name}
        />
      </div>
      <div className="venue-info">
        <span className="venue-type">{typeLabel}</span>
        <h3>{venue.business_name}</h3>
        <p className="venue-location">
          <MapPin size={14}/> {venue.area ? `${venue.area} - ` : ''}{venue.city}
        </p>
        <div className="venue-meta">
          <span className="venue-capacity"><Users size={14}/> Up to {venue.capacity || '—'}</span>
          <div className="venue-price">
            <small>STARTING FROM</small>
            <strong>
              {venue.min_price ? `Rs ${venue.min_price}` : 'On request'}
              {venue.min_price && <span>/{venue.price_unit?.replace('per_', '') || 'head'}</span>}
            </strong>
          </div>
        </div>
        <Link to={`/venues/${venue.id}`} className="btn-view-details-card">
          View Details <ArrowRight size={16}/>
        </Link>
      </div>
    </div>
  );
};

export default VenueCard;