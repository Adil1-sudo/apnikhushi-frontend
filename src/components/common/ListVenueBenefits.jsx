import { MonitorSmartphone, Image as ImageIcon, FileText, Users } from 'lucide-react';
import './ListVenueBenefits.css';

const ListVenueBenefits = () => {
    const benefits = [
        { icon: <MonitorSmartphone size={24} />, title: 'Online Business Visibility', desc: 'Appear in search results when families look for venues in your city, any time of day.' },
        { icon: <ImageIcon size={24} />, title: 'Showcase Venue Photos', desc: 'Let your hall, stage, lawn and décor speak for themselves with a full photo gallery.' },
        { icon: <FileText size={24} />, title: 'Display Packages and Facilities', desc: 'Share capacity, parking, catering, AC and package details so guests know what to expect.' },
        { icon: <Users size={24} />, title: 'Reach More Potential Customers', desc: 'Receive calls and WhatsApp messages directly from families planning their events.' },
    ];

    return (
        <section className="benefits-section container">
            <span className="section-label">WHY LIST YOUR VENUE?</span>
            <h2 className="benefits-title">
                A simple way to be <span className="accent-text-italic">found</span> by<br />families in you own <span className="accent-text-italic">City</span>
            </h2>

            <div className="benefits-grid">
                {benefits.map((benefit, idx) => (
                    <div className="benefit-card" key={idx}>
                        <div className="benefit-icon-wrap">{benefit.icon}</div>
                        <h3>{benefit.title}</h3>
                        <p>{benefit.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ListVenueBenefits;