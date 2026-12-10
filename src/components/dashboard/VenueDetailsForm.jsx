import React from 'react';
import { Building2, Check } from 'lucide-react';
import './FormStyles.css';

const FACILITY_LIST = [
  'Bridal room', 'Prayer area', 'In-house catering', 'Stage decoration',
  'Sound system', 'Separate family seating', 'Valet parking',
  'Wheelchair access', 'CCTV security', 'Washrooms'
];

const VenueDetailsForm = ({ draft, onChange }) => {
  const handleChange = (e) => {
    onChange({ [e.target.name]: e.target.value });
  };

  const toggleFacility = (f) => {
    const next = draft.facilities.includes(f)
      ? draft.facilities.filter(x => x !== f)
      : [...draft.facilities, f];
    onChange({ facilities: next });
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <div className="form-header-icon"><Building2 size={16}/></div>
        <div>
          <h2>Venue Details</h2>
          <p>Capacity and facilities families ask about most.</p>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Guest capacity</label>
          <input
            type="number"
            name="capacity"
            value={draft.capacity}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Setting</label>
          <select name="setting" value={draft.setting} onChange={handleChange}>
            <option value="indoor">Indoor</option>
            <option value="outdoor">Outdoor</option>
            <option value="both">Both</option>
          </select>
        </div>
      </div>

      <div className="form-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="form-group">
          <label>Parking</label>
          <select
            name="has_parking"
            value={draft.has_parking}
            onChange={(e) => onChange({ has_parking: Number(e.target.value) })}
          >
            <option value={1}>Yes</option>
            <option value={0}>No</option>
          </select>
        </div>
        <div className="form-group">
          <label>AC</label>
          <select
            name="has_ac"
            value={draft.has_ac}
            onChange={(e) => onChange({ has_ac: Number(e.target.value) })}
          >
            <option value={1}>Yes</option>
            <option value={0}>No</option>
          </select>
        </div>
        <div className="form-group">
          <label>Generator</label>
          <select
            name="has_generator"
            value={draft.has_generator}
            onChange={(e) => onChange({ has_generator: Number(e.target.value) })}
          >
            <option value={1}>Yes</option>
            <option value={0}>No</option>
          </select>
        </div>
      </div>

      {draft.has_parking === 1 && (
        <div className="form-group">
          <label>Parking capacity (cars)</label>
          <input
            type="number"
            name="parking_capacity"
            value={draft.parking_capacity}
            onChange={handleChange}
          />
        </div>
      )}

      <div className="form-group">
        <label>Other facilities</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
          {FACILITY_LIST.map(f => {
            const active = draft.facilities.includes(f);
            return (
              <span
                key={f}
                onClick={() => toggleFacility(f)}
                className={`facility-chip ${active ? 'active' : ''}`}
              >
                {f} {active && <Check size={12}/>}
              </span>
            );
          })}
        </div>
      </div>

      <div className="form-group">
        <label>Anything else?</label>
        <textarea
          name="other_facilities"
          rows="2"
          value={draft.other_facilities}
          onChange={handleChange}
          placeholder="e.g. Separate ladies' entrance, fireworks allowed"
        />
      </div>

      <div className="form-hint">
        <p>💡 Click <strong>Save Changes</strong> in the sidebar to save your edits across all tabs.</p>
      </div>
    </div>
  );
};

export default VenueDetailsForm;