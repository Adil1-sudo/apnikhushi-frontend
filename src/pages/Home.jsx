import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import HeroSection from '../components/common/HeroSection';
import StatsSection from '../components/common/StatsSection';
import VenueCard from '../components/common/VenueCard';
import WhyChooseUs from '../components/common/WhyChooseUs';
import HowItWorks from '../components/common/HowItWorks';
import VendorCTA from '../components/common/VendorCTA';
import CityExplore from '../components/common/CityExplore';
import SectionHeader from '../components/ui/SectionHeader';
import { SecondaryButton } from '../components/ui/Buttons';
import api from '../api/client';
import './Home.css';

const Home = () => {
  const [featuredVenues, setFeaturedVenues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/venues', { params: { limit: 4 } });
        setFeaturedVenues(data.venues || []);
      } catch (err) {
        console.error('Failed to load featured venues:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <>
      <HeroSection />
      <StatsSection />

      <section className="featured-section container">
        <SectionHeader
          label="FEATURED VENUES"
          title={<>Handpicked halls & marquees<br/>near you</>}
        >
          <Link to="/venues" className="btn-explore-all">
            Explore all venues <ArrowRight size={16} />
          </Link>
        </SectionHeader>

        <div className="demo-alert">
          <span className="info-icon">i</span>
          <strong>Live listings.</strong> These venues are published by their owners on ApniKhushi.
        </div>

        {loading ? (
          <p style={{ padding: 30, textAlign: 'center', color: '#999' }}>Loading featured venues...</p>
        ) : featuredVenues.length === 0 ? (
          <p style={{ padding: 30, textAlign: 'center', color: '#999' }}>
            No venues published yet. Be the first — <Link to="/list-venue" style={{ color: '#6E1F2E', fontWeight: 600 }}>List your venue</Link>.
          </p>
        ) : (
          <div className="venues-grid">
            {featuredVenues.map((venue) => (
              <VenueCard key={venue.id} venue={venue} />
            ))}
          </div>
        )}
      </section>

      <WhyChooseUs />
      <HowItWorks />
      <VendorCTA />
      <CityExplore />
    </>
  );
};

export default Home;