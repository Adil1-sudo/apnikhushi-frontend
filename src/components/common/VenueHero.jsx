import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, Building2, Share2, Heart, CheckCircle2 } from 'lucide-react';
import { UPLOADS_URL } from '../../api/client';
import './VenueHero.css';

const VenueHero = ({ venue }) => {
  if (!venue) return null;

  const typeLabel = {
    marquee: 'Marquee',
    banquet_hall: 'Banquet Hall',
    marriage_hall: 'Marriage Hall',
    lawn: 'Lawn',
    other: 'Venue'
  }[venue.business_type] || 'Venue';

  const shareVenue = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: venue.business_name,
          text: `Check out ${venue.business_name} on ApniKhushi`,
          url: window.location.href
        });
      } catch (_) {}
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied!');
    }
  };

  return (
    <section className="venue-hero-section">
      <div
        className="venue-hero-bg"
        style={{
          backgroundImage: venue.cover_image
            ? `url(${UPLOADS_URL}${venue.cover_image})`
            : 'url(https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1920)'
        }}
      ></div>
      <div className="venue-hero-overlay"></div>

      <div className="container venue-hero-content">
        <div className="venue-breadcrumbs">
          <Link to="/">HOME</Link> <span className="divider">/</span>
          <Link to="/venues">VENUES</Link> <span className="divider">/</span>
          <span className="active">{venue.business_name?.toUpperCase()}</span>
        </div>

        <div className="venue-badges">
          <span className="verified-badge">
            <CheckCircle2 size={12}/> VERIFIED VENUE
          </span>
        </div>

        <h1 className="venue-main-title">{venue.business_name}</h1>

        <div className="venue-key-info">
          <span><MapPin size={16} /> {venue.area ? `${venue.area} · ` : ''}{venue.city}</span>
          {venue.capacity && <span><Users size={16} /> Up to {venue.capacity} guests</span>}
          <span><Building2 size={16} /> {typeLabel}</span>
        </div>
      </div>
    </section>
  );
};

export default VenueHero;