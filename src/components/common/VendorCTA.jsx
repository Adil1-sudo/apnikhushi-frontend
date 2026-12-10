import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { GoldButton } from '../ui/Buttons';
import './VendorCTA.css';

const VendorCTA = () => {
  const perks = [
    'Beautiful venue profile',
    'Showcase packages & menus',
    'Direct calls & WhatsApp leads',
    'Zero booking commission'
  ];

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="cta-section container">
      <div className="cta-banner">
        <div className="cta-content">
          <span className="section-label gold-label">FOR VENUE OWNERS</span>
          <h2>Own a Marriage Hall<br/>or <span className="accent-text-italic">Marquee?</span></h2>
          <p>Bring your venue online and make it discoverable to families searching for wedding venues in your city.</p>
          <ul className="cta-list">
            {perks.map((perk, idx) => (
              <li key={idx}><CheckCircle2 size={18} className="gold-icon"/> {perk}</li>
            ))}
          </ul>
          <div className="cta-buttons">
            <Link to="/list-venue">
              <GoldButton>List Your Venue <ArrowRight size={16}/></GoldButton>
            </Link>
            <button className="btn-text" onClick={scrollToHowItWorks}>
              See how listing works
            </button>
          </div>
        </div>
        <div className="cta-image-wrap">
          <img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800" alt="Venue Setup" />
          <div className="cta-floating-card">
            <div className="floating-icon"><CheckCircle2 size={16}/></div>
            <div>
              <strong>New enquiry</strong>
              <p>Live from your venue</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VendorCTA;