import { CheckCircle2, Users, Store } from 'lucide-react';
import './AboutHowWeHelp.css';

const AboutHowWeHelp = () => {
    const forFamilies = [
        'Discover local wedding venues.',
        'Explore venue photographs.',
        'Understand facilities and packages.',
        'Contact businesses directly.'
    ];

    const forOwners = [
        'Build an online business profile.',
        'Showcase venue photographs.',
        'Display facilities and packages.',
        'Increase online visibility.'
    ];

    return (
        <section className="how-we-help-section">
            <div className="container text-center">
                <h2 className="how-we-help-title">How we <span className="accent-text-italic">help</span></h2>

                <div className="help-cards-grid">
                    {/* Families Card */}
                    <div className="help-card dark-bg">
                        <span className="help-badge"><Users size={14} /> FOR FAMILIES</span>
                        <h3>How we help customers</h3>
                        <ul>
                            {forFamilies.map((item, idx) => (
                                <li key={idx}><CheckCircle2 size={18} className="gold-icon" /> {item}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Owners Card */}
                    <div className="help-card dark-bg">
                        <span className="help-badge"><Store size={14} /> FOR VENUE OWNERS</span>
                        <h3>How we help venue owners</h3>
                        <ul>
                            {forOwners.map((item, idx) => (
                                <li key={idx}><CheckCircle2 size={18} className="gold-icon" /> {item}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutHowWeHelp;