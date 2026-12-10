import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, ArrowRight } from 'lucide-react';
import { UPLOADS_URL } from '../../api/client';
import SectionHeader from '../ui/SectionHeader';
import { SecondaryButton } from '../ui/Buttons';
import './SimilarVenues.css';

const SimilarVenues = ({ venues = [] }) => {
  if (!venues.length) return null;

  return (
    <section className="similar-venues-section container">
      <SectionHeader label="YOU MAY ALSO LIKE" title="Similar venues">
        <Link to="/venues" style={{ textDecoration: 'none' }}>
          <SecondaryButton>Explore all venues <ArrowRight size={16} /></SecondaryButton>
        </Link>
      </SectionHeader>

      <div className="similar-grid">
        {venues.map(v => (
          <Link to={`/venues/${v.id}`} key={v.id} className="similar-card">
            <img
              src={v.cover_image ? UPLOADS_URL + v.cover_image : 'https://via.placeholder.com/400x300?text=No+Image'}
              alt={v.business_name}
            />
            <div className="similar-info">
              <h3>{v.business_name}</h3>
              <p><MapPin size={14}/> {v.city}</p>
              <div className="similar-meta">
                <span><Users size={14}/> {v.capacity || '—'} guests</span>
                <strong>{v.min_price ? `Rs ${v.min_price}` : 'On request'}</strong>
              </div>
              <span className="btn-view-details">View Details <ArrowRight size={14}/></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default SimilarVenues;