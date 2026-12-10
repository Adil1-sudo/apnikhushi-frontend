import React from 'react';
import { MapPin } from 'lucide-react';
import './FormStyles.css';

const LocationForm = ({ draft, onChange }) => {
  const handleChange = (e) => {
    onChange({ [e.target.name]: e.target.value });
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <div className="form-header-icon"><MapPin size={16}/></div>
        <div>
          <h2>Location</h2>
          <p>Help guests find you easily.</p>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>City</label>
          <input name="city" value={draft.city} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Area</label>
          <input name="area" value={draft.area} onChange={handleChange} />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Province</label>
          <input name="province" value={draft.province} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Postal Code</label>
          <input name="postal_code" value={draft.postal_code} onChange={handleChange} />
        </div>
      </div>

      <div className="form-group">
        <label>Complete address</label>
        <textarea
          name="address"
          rows="2"
          value={draft.address}
          onChange={handleChange}
        />
      </div>

      <div className="form-hint">
        <p>💡 Click <strong>Save Changes</strong> in the sidebar to save your edits across all tabs.</p>
      </div>
    </div>
  );
};

export default LocationForm;