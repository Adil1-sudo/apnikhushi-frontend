import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import ListVenueHero from '../components/common/ListVenueHero';
import ListVenueBenefits from '../components/common/ListVenueBenefits';
import ListVenueSteps from '../components/common/ListVenueSteps';
import VenueProfilePreview from '../components/common/VenueProfilePreview';
import './ListYourVenue.css';

const ListYourVenue = () => {
  return (
    <div className="list-venue-page">
      <ListVenueHero />
      <ListVenueBenefits />
      <ListVenueSteps />
      <VenueProfilePreview />

      {/* CTA: Contact us to get started */}
      <section className="container" style={{ padding: '40px 20px 80px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', marginBottom: 12 }}>
          Ready to get listed?
        </h2>
        <p style={{ color: '#77716F', maxWidth: 500, margin: '0 auto 24px', lineHeight: 1.6 }}>
          Contact our team and we'll create your vendor account, verify your venue, and publish your profile.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" className="btn-hero-primary" style={{ textDecoration: 'none' }}>
            Contact Us <ArrowRight size={16}/>
          </Link>
          <a
            href="https://wa.me/923156723594"
            target="_blank"
            rel="noreferrer"
            className="btn-hero-whatsapp"
            style={{ textDecoration: 'none' }}
          >
            <MessageCircle size={16}/> WhatsApp
          </a>
        </div>
      </section>

      <section className="bottom-cta-banner-wrapper container">
        <div className="bottom-cta-banner">
          <div className="banner-bg-image"></div>
          <div className="banner-overlay"></div>
          <div className="banner-content">
            <h2>Let's Bring Your Venue <span className="accent-text-italic">Online.</span></h2>
            <p>Join the venue owners helping families find the right place for their celebrations.</p>
            <Link to="/contact" className="btn-banner-gold" style={{ textDecoration: 'none' }}>
              Get in Touch <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ListYourVenue;