import React from 'react';
import { Info, Save, CheckCircle2 } from 'lucide-react';
import './RegisterVendorFooter.css';

const RegisterVendorFooter = ({ onSubmit, onDraft, onCancel, saving, savingDraft }) => {
  return (
    <div className="register-footer-card">
      <div className="footer-status">
        <Info size={16} className="info-icon" />
        <span>{saving || savingDraft ? 'Saving...' : 'Not saved yet'}</span>
      </div>

      <div className="footer-actions">
        <button
          type="button"
          className="btn-cancel"
          onClick={onCancel}
          disabled={saving || savingDraft}
        >
          Cancel
        </button>

        <button
          type="button"
          className="btn-save-draft"
          onClick={onDraft}
          disabled={saving || savingDraft}
        >
          <Save size={16} />
          {savingDraft ? 'Saving draft...' : 'Save as Draft'}
        </button>

        <button
          type="button"
          className="btn-create-account"
          onClick={onSubmit}
          disabled={saving || savingDraft}
        >
          <CheckCircle2 size={16} />
          {saving ? 'Creating...' : 'Create Vendor Account'}
        </button>
      </div>
    </div>
  );
};

export default RegisterVendorFooter;