import { Send } from 'lucide-react';
import './ContactForm.css';

const ContactForm = () => {
    return (
        <div className="contact-form-card">
            <h3>Send an inquiry</h3>

            <form className="contact-form">
                <div className="form-row">
                    <div className="form-group">
                        <label>Your name *</label>
                        <input type="text" required />
                    </div>
                    <div className="form-group">
                        <label>Phone / WhatsApp *</label>
                        <input type="tel" placeholder="03XX XXXXXXX" required />
                    </div>
                </div>

                <div className="form-group">
                    <label>Email (optional)</label>
                    <input type="email" />
                </div>

                <div className="form-group">
                    <label>I am a *</label>
                    <select required defaultValue="">
                        <option value="" disabled>Select one</option>
                        <option value="family">Family/Customer</option>
                        <option value="owner">Venue Owner</option>
                        <option value="other">Other</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Message *</label>
                    <textarea rows="5" required></textarea>
                </div>

                <button type="submit" className="btn-send-inquiry">
                    Send inquiry <Send size={16} />
                </button>
            </form>
        </div>
    );
};

export default ContactForm;