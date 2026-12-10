import React from 'react';
import './FormCard.css';

const BusinessInfoForm = ({ data, onChange }) => {
  return (
    <div className="form-card">
      <div className="card-header">
        <div className="step-number">1</div>
        <div className="card-title-area"><h2>Business Information</h2><p>Core details about the marriage hall or marquee.</p></div>
      </div>

      <div className="form-grid full">
        <div className="form-group">
          <label>Business / Venue Name <span className="req">*</span></label>
          <input value={data.business_name} onChange={e => onChange({ business_name: e.target.value })} placeholder="e.g. Noor Mahal Marquee" />
        </div>
      </div>

      <div className="form-grid" style={{ marginTop: 20 }}>
        <div className="form-group">
          <label>Business Type <span className="req">*</span></label>
          <select value={data.business_type} onChange={e => onChange({ business_type: e.target.value })}>
            <option value="">Select a type</option>
            <option value="marquee">Marquee</option>
            <option value="banquet_hall">Banquet Hall</option>
            <option value="marriage_hall">Marriage Hall</option>
            <option value="lawn">Lawn</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="form-group">
          <label>Business Owner Name <span className="req">*</span></label>
          <input value={data.owner_name} onChange={e => onChange({ owner_name: e.target.value })} placeholder="Full name as on CNIC" />
        </div>
      </div>

      <div className="form-grid" style={{ marginTop: 20 }}>
        <div className="form-group">
          <label>CNIC Number <span className="req">*</span></label>
          <input value={data.cnic} onChange={e => onChange({ cnic: e.target.value })} placeholder="12345-1234567-1" />
        </div>
      </div>

      <div className="form-grid full" style={{ marginTop: 20 }}>
        <div className="form-group">
          <label>Business Address <span className="req">*</span></label>
          <input value={data.address} onChange={e => onChange({ address: e.target.value })} placeholder="Plot number, street, area, landmark" />
        </div>
      </div>

      <div className="form-grid" style={{ marginTop: 20 }}>
        <div className="form-group">
          <label>City <span className="req">*</span></label>
          <input value={data.city} onChange={e => onChange({ city: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Province <span className="req">*</span></label>
          <input value={data.province} onChange={e => onChange({ province: e.target.value })} />
        </div>
      </div>

      <div className="form-grid" style={{ marginTop: 20 }}>
        <div className="form-group">
          <label>Postal Code (optional)</label>
          <input value={data.postal_code} onChange={e => onChange({ postal_code: e.target.value })} />
        </div>
      </div>
    </div>
  );
};

export default BusinessInfoForm;