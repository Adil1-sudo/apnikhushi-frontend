import { Info, ShieldCheck, MessageCircle, ArrowRight } from 'lucide-react';
import './VenueRegistrationForm.css';

const VenueRegistrationForm = () => {
    return (
        <section className="registration-section container">
            <div className="registration-layout">

                {/* Left Side Info */}
                <div className="reg-info">
                    <span className="section-label">REGISTER</span>
                    <h2 className="reg-title">Tell us about your<br /><span className="accent-text-italic">venue</span></h2>
                    <p className="reg-desc">Share a few details and our team will get in touch to verify your listing before it goes live.</p>

                    <ul className="reg-bullets">
                        <li><Info size={16} className="gold-icon" /> Your contact details are only used to verify your listing.</li>
                        <li><ShieldCheck size={16} className="gold-icon" /> No booking commission on your events.</li>
                        <li><MessageCircle size={16} className="gold-icon" /> Prefer to talk? Message us on WhatsApp.</li>
                    </ul>
                </div>

                {/* Right Side Form */}
                <div className="reg-form-wrapper">
                    <form className="venue-reg-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>Business name *</label>
                                <input type="text" placeholder="e.g. Noor Mahal Marquee" required />
                            </div>
                            <div className="form-group">
                                <label>Owner name *</label>
                                <input type="text" placeholder="Your full name" required />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Phone number *</label>
                                <input type="tel" placeholder="03XX XXXXXXX" required />
                            </div>
                            <div className="form-group">
                                <label>WhatsApp number *</label>
                                <input type="tel" placeholder="03XX XXXXXXX" required />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>City *</label>
                                <select required defaultValue="">
                                    <option value="" disabled>Select city</option>
                                    <option value="sadiqabad">Sadiqabad</option>
                                    <option value="rahimyarkhan">Rahim Yar Khan</option>
                                    <option value="bahawalpur">Bahawalpur</option>
                                    <option value="multan">Multan</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Area *</label>
                                <input type="text" placeholder="e.g. Model Town" required />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Business address *</label>
                            <input type="text" placeholder="Street, landmark" required />
                        </div>

                        <div className="form-group">
                            <label>Short description *</label>
                            <textarea rows="4" placeholder="Capacity, facilities, and what makes your venue special" required></textarea>
                        </div>

                        <button type="submit" className="btn-submit-reg">
                            Submit Registration <ArrowRight size={18} />
                        </button>
                        <p className="form-note">Fields marked * are required.</p>
                    </form>
                </div>

            </div>
        </section>
    );
};

export default VenueRegistrationForm;