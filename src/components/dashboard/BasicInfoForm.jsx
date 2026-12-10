import React from 'react';
import { Info } from 'lucide-react';
import './FormStyles.css';

const BasicInfoForm = ({ draft, onChange }) => {
  const handleChange = (e) => {
    onChange({ [e.target.name]: e.target.value });
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <div className="form-header-icon"><Info size={16}/></div>
        <div>
          <h2>Basic Information</h2>
          <p>How families will see and contact your venue.</p>
        </div>
      </div>

      <div className="form-group">
        <label>Venue name</label>
        <input
          name="business_name"
          value={draft.business_name}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Business phone</label>
          <input
            name="contact_phone"
            value={draft.contact_phone}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>WhatsApp number</label>
          <input
            name="whatsapp_number"
            value={draft.whatsapp_number}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-group">
        <label>Short description</label>
        <textarea
          name="short_description"
          rows="4"
          value={draft.short_description}
          onChange={handleChange}
        />
      </div>

      <div className="form-hint">
        <p>💡 Click <strong>Save Changes</strong> in the sidebar to save your edits across all tabs.</p>
      </div>
    </div>
  );
};

export default BasicInfoForm;