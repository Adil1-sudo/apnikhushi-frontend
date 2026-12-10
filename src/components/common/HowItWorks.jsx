import React from 'react';
import { Search, Building2, LayoutGrid, PhoneCall } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    { icon: <Search size={20} />, title: 'Search your city', desc: 'Choose your city and guest count to see venues that fit.' },
    { icon: <Building2 size={20} />, title: 'Explore marriage halls', desc: 'Browse photos, facilities and packages for each venue.' },
    { icon: <LayoutGrid size={20} />, title: 'Compare venues', desc: 'Shortlist favourites by price, capacity and amenities.' },
    { icon: <PhoneCall size={20} />, title: 'Contact your preferred venue', desc: 'Call or WhatsApp the owner to confirm dates and book.', active: true },
  ];

  return (
    <section id="how-it-works" className="how-it-works container">
      <SectionHeader
        label="HOW IT WORKS"
        title={<>From search to "Qubool Hai"<br/>in four steps</>}
      />

      <div className="steps-container">
        <div className="step-line"></div>
        {steps.map((step, idx) => (
          <div className="step-item" key={idx}>
            <div className={`step-icon ${step.active ? 'active-step' : ''}`}>
              {step.icon}
            </div>
            <h4>{step.title}</h4>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;