import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Search, Building2, Users, CheckCircle2 } from 'lucide-react';
import { PrimaryButton } from '../ui/Buttons';
import api from '../../api/client';
import './HeroSection.css';

const HeroSection = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [capacity, setCapacity] = useState('');
  const [cities, setCities] = useState([]);

  // Load cities from API
  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/venues/cities');
        setCities(data.cities || []);
        if (data.cities?.length > 0) setCity(data.cities[0].city);
      } catch (err) {
        console.error('Failed to load cities:', err);
      }
    })();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (city) params.set('city', city);
    if (capacity && capacity !== 'any') params.set('min_capacity', capacity);
    navigate(`/venues?${params.toString()}`);
  };

  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <div className="hero-badge">
          <MapPin size={14} /> PAKISTAN'S WEDDING VENUE MARKETPLACE
        </div>
        <h1 className="hero-title">
          Find the Perfect<br />
          <span className="hero-accent-text">Wedding Venue</span> in Your City.
        </h1>
        <p className="hero-subtitle">
          Discover beautiful marriage halls and marquees, explore their facilities and packages, and connect directly with venue owners.
        </p>

        <form className="search-bar-container" onSubmit={handleSearch}>
          <div className="search-input-group">
            <Building2 size={20} className="search-icon" />
            <div className="input-text">
              <span className="label">Venue Name</span>
              <input
                type="text"
                placeholder="e.g. Noor Mahal Marquee"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="search-divider"></div>
          <div className="search-input-group">
            <MapPin size={20} className="search-icon" />
            <div className="input-text">
              <span className="label">City</span>
              <select value={city} onChange={(e) => setCity(e.target.value)}>
                {cities.length === 0 ? (
                  <option value="">Loading...</option>
                ) : (
                  cities.map((c, i) => (
                    <option key={i} value={c.city}>{c.city}</option>
                  ))
                )}
              </select>
            </div>
          </div>
          <div className="search-divider"></div>
          <div className="search-input-group">
            <Users size={20} className="search-icon" />
            <div className="input-text">
              <span className="label">Guests</span>
              <select value={capacity} onChange={(e) => setCapacity(e.target.value)}>
                <option value="">Any capacity</option>
                <option value="200">200+</option>
                <option value="500">500+</option>
                <option value="1000">1000+</option>
              </select>
            </div>
          </div>
          <PrimaryButton type="submit" className="search-submit-btn">
            <Search size={18} /> Search
          </PrimaryButton>
        </form>

        <div className="hero-features">
          <span><CheckCircle2 size={16} className="hero-gold-icon"/> Verified venue listings</span>
          <span><CheckCircle2 size={16} className="hero-gold-icon"/> No booking commission</span>
          <span><CheckCircle2 size={16} className="hero-gold-icon"/> Talk to owners directly</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;