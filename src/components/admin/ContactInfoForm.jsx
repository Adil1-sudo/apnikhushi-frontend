import React from 'react';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import './FormCard.css';

const ContactInfoForm = ({ data, onChange }) => {
  return (
    <div className="form-card">
      <div className="card-header">
        <div className="step-number">2</div>
        <div className="card-title-area"><h2>Contact Information</h2><p>How ApniKhushi and families can reach the owner.</p></div>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label>Primary Phone Number <span className="req">*</span></label>
          <div className="input-icon-wrap">
            <Phone size={16} className="field-icon" />
            <input value={data.contact_phone} onChange={e => onChange({ contact_phone: e.target.value })} placeholder="0300-1234567" />
          </div>
        </div>
        <div className="form-group">
          <label>WhatsApp Number (optional)</label>
          <div className="input-icon-wrap">
            <MessageCircle size={16} className="field-icon" />
            <input value={data.whatsapp} onChange={e => onChange({ whatsapp: e.target.value })} placeholder="0300-1234567" />
          </div>
        </div>
      </div>

      <div className="form-grid" style={{ marginTop: 20 }}>
        <div className="form-group">
          <label>Email Address <span className="req">*</span></label>
          <div className="input-icon-wrap">
            <Mail size={16} className="field-icon" />
            <input type="email" value={data.email} onChange={e => onChange({ email: e.target.value })} placeholder="name@business.com" />
          </div>
        </div>
        <div className="form-group">
          <label>Alternative Contact Number (optional)</label>
          <div className="input-icon-wrap">
            <Phone size={16} className="field-icon" />
            <input value={data.alt_phone} onChange={e => onChange({ alt_phone: e.target.value })} placeholder="068-5791234" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfoForm;