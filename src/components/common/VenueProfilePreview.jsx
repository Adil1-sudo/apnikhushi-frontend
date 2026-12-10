import { Info, MapPin, CheckCircle2, PhoneCall, MessageCircle, Snowflake, Utensils, Car, Zap } from 'lucide-react';
import './VenueProfilePreview.css';

const VenueProfilePreview = () => {
    return (
        <section className="profile-preview-section container">
            <div className="preview-layout">

                {/* Left Text Area */}
                <div className="preview-text">
                    <span className="section-label">PROFILE PREVIEW</span>
                    <h2 className="preview-title">See how your venue<br />will <span className="accent-text-italic">appear</span></h2>
                    <p className="preview-desc">
                        Every listing gets a clean, professional profile with your photos, facilities, packages and direct contact buttons.
                    </p>

                    <div className="preview-note-box">
                        <span className="info-icon">i</span>
                        <p><strong>Sample demonstration.</strong> This venue is fictional and shown only to illustrate the layout. Names, prices and capacities are illustrative.</p>
                    </div>
                </div>

                {/* Right Card Mockup */}
                <div className="preview-card-mockup">
                    <div className="mockup-images">
                        <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=400" alt="Main" className="main-img" />
                        <div className="sub-images">
                            <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=200" alt="Sub 1" />
                            <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=200" alt="Sub 2" />
                        </div>
                        <span className="mockup-badge">SAMPLE DEMONSTRATION</span>
                    </div>

                    <div className="mockup-details">
                        <div className="mockup-header">
                            <h3>Noor Mahal Marquee</h3>
                            <span className="verified-badge"><CheckCircle2 size={12} /> Verified</span>
                        </div>
                        <p className="mockup-loc"><MapPin size={14} /> Model Town, Sadiqabad</p>

                        <div className="mockup-stats">
                            <div className="stat"><strong>800</strong><span>GUESTS</span></div>
                            <div className="stat"><strong>200</strong><span>PARKING</span></div>
                            <div className="stat"><strong>Rs 2,200</strong><span>PER HEAD</span></div>
                        </div>

                        <div className="mockup-facilities">
                            <span><Snowflake size={12} /> Air-conditioned</span>
                            <span><Utensils size={12} /> In-house catering</span>
                            <span><Car size={12} /> Parking</span>
                            <span><Zap size={12} /> Generator backup</span>
                        </div>

                        <div className="mockup-actions">
                            <button className="btn-call"><PhoneCall size={16} /> Call Owner</button>
                            <button className="btn-wa"><MessageCircle size={16} /> WhatsApp</button>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default VenueProfilePreview;