import { X, UserPlus, ArrowRight } from 'lucide-react';
import './CreateVendorModal.css';

const CreateVendorModal = ({ onClose }) => {
    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}><X size={20} /></button>

                <div className="modal-header">
                    <div className="modal-header-icon"><UserPlus size={24} /></div>
                    <div>
                        <h2>Create Vendor Account</h2>
                        <p>Onboard a new vendor and send them login credentials.</p>
                    </div>
                </div>

                <form className="create-vendor-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label>Business Name *</label>
                            <input type="text" placeholder="e.g. Noor Mahal Marquee" required />
                        </div>
                        <div className="form-group">
                            <label>Owner Name *</label>
                            <input type="text" placeholder="Full name" required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Email *</label>
                            <input type="email" placeholder="vendor@example.com" required />
                        </div>
                        <div className="form-group">
                            <label>Phone *</label>
                            <input type="tel" placeholder="03XX XXXXXXX" required />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>City *</label>
                        <select required>
                            <option value="">Select city</option>
                            <option>Sadiqabad</option>
                            <option>Rahim Yar Khan</option>
                            <option>Bahawalpur</option>
                            <option>Multan</option>
                        </select>
                    </div>

                    <div className="modal-actions">
                        <button type="button" className="modal-btn secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="modal-btn success">
                            Create Account <ArrowRight size={16} />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateVendorModal;