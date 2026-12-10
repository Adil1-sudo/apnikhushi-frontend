import React from 'react';
import './FormCard.css';

const AccountSettingsForm = ({ data, onChange }) => {
  return (
    <div className="form-card">
      <div className="card-header">
        <div className="step-number">4</div>
        <div className="card-title-area"><h2>Account Settings</h2><p>Control access and verification.</p></div>
      </div>

      <div className="form-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="form-group">
          <label>Account Status <span className="req">*</span></label>
          <select value={data.account_status} onChange={e => onChange({ account_status: e.target.value })}>
            <option value="pending">Pending</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
        <div className="form-group">
          <label>Email Verification</label>
          <select value={data.email_verified} onChange={e => onChange({ email_verified: Number(e.target.value) })}>
            <option value={0}>Not verified</option>
            <option value={1}>Verified</option>
          </select>
        </div>
        <div className="form-group">
          <label>Phone Verification</label>
          <select value={data.phone_verified} onChange={e => onChange({ phone_verified: Number(e.target.value) })}>
            <option value={0}>Not verified</option>
            <option value={1}>Verified</option>
          </select>
        </div>
      </div>

      <div className="form-grid full" style={{ marginTop: 20 }}>
        <div className="form-group">
          <label>Admin Notes (optional, internal only)</label>
          <textarea rows="3" value={data.admin_notes} onChange={e => onChange({ admin_notes: e.target.value })} placeholder="Internal notes..." />
        </div>
      </div>
    </div>
  );
};

export default AccountSettingsForm;