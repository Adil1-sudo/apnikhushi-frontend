import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, Snowflake, Car, Utensils, Zap, Info, ArrowRight } from 'lucide-react';
import { UPLOADS_URL } from '../../api/client';
import './ExploreVenueCard.css';

const ExploreVenueCard = ({ venue }) => {
  const facilities = venue.facilities || [];
  return (
    <div className="explore-card">
      <div className="explore-image-wrap">
        <img src={venue.cover_image ? UPLOADS_URL + venue.cover_image : 'https://via.placeholder.com/600x400?text=No+Image'} alt={venue.business_name} />
        <span className="venue-type-tag">{venue.business_type}</span>
        {venue.setting && <span className="environment-tag"><Info size={12}/> {venue.setting}</span>}
      </div>

      <div className="explore-info">
        <h3>{venue.business_name}</h3>
        <p className="explore-location"><MapPin size={14}/> {venue.area ? `${venue.area} · ` : ''}{venue.city}</p>

        <div className="features-row">
          {venue.has_ac === 1 && <span className="feature-tag"><Snowflake size={12}/> AC</span>}
          {venue.has_parking === 1 && <span className="feature-tag"><Car size={12}/> Parking</span>}
          {facilities.includes('In-house catering') && <span className="feature-tag"><Utensils size={12}/> Catering</span>}
          {venue.has_generator === 1 && <span className="feature-tag"><Zap size={12}/> Generator</span>}
          {facilities.slice(0, 1).map((f, i) => <span key={i} className="feature-tag">{f}</span>)}
        </div>

        <div className="explore-divider"></div>

        <div className="explore-meta">
          <span className="explore-capacity"><Users size={16}/> Up to {venue.capacity || '—'}</span>
          <div className="explore-price">
            <small>STARTING FROM</small>
            <strong>{venue.min_price ? `Rs ${venue.min_price}` : 'On request'}<span>{venue.min_price ? `/${venue.price_unit?.replace('per_', '') || 'head'}` : ''}</span></strong>
          </div>
        </div>

        <Link to={`/venues/${venue.id}`} className="btn-explore-details">
          View Details <ArrowRight size={16}/>
        </Link>
      </div>
    </div>
  );
};

export default ExploreVenueCard;