import { Building2, ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react';
import './ListVenueHero.css';

const ListVenueHero = () => {
    return (
        <section className="list-venue-hero">
            <div className="hero-bg-image"></div>
            <div className="hero-overlay-gradient"></div>

            <div className="container hero-content-wrapper">
                <div className="hero-top-badge">
                    <Building2 size={14} /> FOR MARRIAGE HALL & MARQUEE OWNERS
                </div>

                <h1 className="hero-main-title">
                    Your Venue Deserves to<br />
                    <span className="accent-text-italic">Be Discovered.</span>
                </h1>

                <p className="hero-description">
                    Bring your marriage hall or marquee online and reach families searching for wedding venues in your city.
                </p>

                <div className="hero-action-buttons">
                    <a
                      href="/contact"
                      className="btn-hero-primary"
                      style={{ textDecoration: 'none' }}
                    >
                        Register Your Venue <ArrowRight size={18} />
                    </a>
                    <a
                      href="https://wa.me/923156723594"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-hero-whatsapp"
                      style={{ textDecoration: 'none' }}
                    >
                        <MessageCircle size={16}/> Contact Us on WhatsApp
                    </a>
                </div>

                <div className="hero-trust-indicators">
                    <span><CheckCircle2 size={16} className="gold-icon" /> Free to register</span>
                    <span><CheckCircle2 size={16} className="gold-icon" /> You keep your own bookings</span>
                    <span><CheckCircle2 size={16} className="gold-icon" /> Verified by our team</span>
                </div>
            </div>
        </section>
    );
};

export default ListVenueHero;