import React from 'react';
import { Car, Snowflake, Zap, Utensils, DoorOpen, Music, LayoutGrid, Shield, Waves, Sparkles } from 'lucide-react';
import './VenueFacilities.css';

const FACILITY_ICONS = {
  'Bridal room': <DoorOpen size={20} />,
  'Prayer area': <Sparkles size={20} />,
  'In-house catering': <Utensils size={20} />,
  'Stage decoration': <Music size={20} />,
  'Sound system': <Music size={20} />,
  'Separate family seating': <LayoutGrid size={20} />,
  'Valet parking': <Car size={20} />,
  'Wheelchair access': <Waves size={20} />,
  'CCTV security': <Shield size={20} />,
  'Washrooms': <DoorOpen size={20} />
};

const VenueFacilities = ({ venue }) => {
  if (!venue) return null;

  const list = [];

  if (venue.has_parking) {
    list.push({
      icon: <Car size={20} />,
      title: 'Parking',
      desc: venue.parking_capacity ? `${venue.parking_capacity}+ cars` : 'Available'
    });
  }
  if (venue.has_ac) {
    list.push({ icon: <Snowflake size={20} />, title: 'Air conditioning', desc: 'Fully air-conditioned' });
  }
  if (venue.has_generator) {
    list.push({ icon: <Zap size={20} />, title: 'Generator backup', desc: 'Full-load backup' });
  }

  (venue.facilities || []).forEach(f => {
    list.push({
      icon: FACILITY_ICONS[f] || <Utensils size={20} />,
      title: f,
      desc: 'Available'
    });
  });

  if (list.length === 0) return null;

  return (
    <section className="venue-facilities-section container">
      <span className="section-label">VENUE FACILITIES</span>
      <h2 className="facilities-title">What this venue offers.</h2>

      <div className="facilities-grid">
        {list.map((fac, i) => (
          <div className="facility-card" key={i}>
            <div className="facility-icon">{fac.icon}</div>
            <div>
              <h4>{fac.title}</h4>
              <p>{fac.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default VenueFacilities;