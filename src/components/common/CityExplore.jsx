import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import api from '../../api/client';
import './CityExplore.css';

const CITY_IMAGES = {
  Sadiqabad: 'https://images.unsplash.com/photo-1585931709551-4588c12e5a47?auto=format&fit=crop&q=80&w=400',
  'Rahim Yar Khan': 'https://images.unsplash.com/photo-1605526355120-7b477b9f4e90?auto=format&fit=crop&q=80&w=400',
  Bahawalpur: 'https://images.unsplash.com/photo-1563298723-dcfebaa392e3?auto=format&fit=crop&q=80&w=400',
  Multan: 'https://images.unsplash.com/photo-1524396309943-e03f5249f002?auto=format&fit=crop&q=80&w=400',
  Lahore: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&q=80&w=400',
  Karachi: 'https://images.unsplash.com/photo-1568392056194-c4f0e8c4e0e4?auto=format&fit=crop&q=80&w=400',
  Islamabad: 'https://images.unsplash.com/photo-1590942114819-c3d7f8c0e44f?auto=format&fit=crop&q=80&w=400',
  Faisalabad: 'https://images.unsplash.com/photo-1596802254605-4e6a1e06c5a1?auto=format&fit=crop&q=80&w=400',
};

const CityExplore = () => {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/venues/cities');
        setCities(data.cities || []);
      } catch (err) {
        console.error('Failed to load cities:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <section className="cities-section container">
        <SectionHeader
          label="EXPLORE BY CITY"
          title="Growing across Pakistan"
          subtitle={<>We're launching city by city to make sure every listing is accurate.</>}
        />
        <p style={{ padding: 30, textAlign: 'center', color: '#999' }}>Loading cities...</p>
      </section>
    );
  }

  if (cities.length === 0) {
    return (
      <section className="cities-section container">
        <SectionHeader
          label="EXPLORE BY CITY"
          title="Growing across Pakistan"
          subtitle={<>We're launching city by city to make sure every listing is accurate.</>}
        />
        <p style={{ padding: 30, textAlign: 'center', color: '#999' }}>
          No cities active yet. Venues will appear here once owners publish them.
        </p>
      </section>
    );
  }

  return (
    <section className="cities-section container">
      <SectionHeader
        label="EXPLORE BY CITY"
        title="Growing across Pakistan"
        subtitle={<>We're launching city by city to make sure every listing is accurate.</>}
      />

      <div className="cities-grid">
        {cities.map((city, idx) => (
          <Link
            to={`/venues?city=${encodeURIComponent(city.city)}`}
            key={idx}
            className="city-card active-city"
          >
            <img
              src={CITY_IMAGES[city.city] || 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=400'}
              alt={city.city}
            />
            <div className="city-overlay"></div>
            <span className="city-badge active-badge">ACTIVE CITY</span>
            <div className="city-info">
              <h3>{city.city}</h3>
              <p>{city.total} venue{city.total > 1 ? 's' : ''}</p>
            </div>
            <div className="city-arrow"><ArrowRight size={18}/></div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CityExplore;