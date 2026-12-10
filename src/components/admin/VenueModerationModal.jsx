import React from 'react';
import { X, EyeOff, Eye, AlertTriangle, Building2, User, MapPin, Users } from 'lucide-react';
import { UPLOADS_URL } from '../../api/client';
import './VenueModerationModal.css';

const VenueModerationModal = ({ venue, onClose, onConfirm }) => {
  if (!venue) return null;
  const isPublished = venue.visibility === 'published';

  return (
    <div className="vm-backdrop" onClick={onClose}>
      <div className="vm-content" onClick={(e) => e.stopPropagation()}>
        <button className="vm-close" onClick={onClose}><X size={20}/></button>

        <div className="vm-header">
          <div className={`vm-icon ${isPublished ? 'hide' : 'publish'}`}>
            {isPublished ? <EyeOff size={24}/> : <Eye size={24}/>}
          </div>
          <div>
            <h2>{isPublished ? 'Hide' : 'Publish'} Venue Listing</h2>
            <p>{isPublished ? 'Hiding removes this venue from the public website. Vendor access remains.' : 'Publishing makes this venue visible again.'}</p>
          </div>
        </div>

        <div className="vm-venue-summary">
          <img src={venue.cover_image ? UPLOADS_URL + venue.cover_image : 'https://via.placeholder.com/60'} alt="" />
          <div><strong>{venue.business_name}</strong><small>{venue.business_type}</small></div>
        </div>

        <div className="vm-detail-grid">
          <div><User size={16}/><span><small>VENDOR</small><strong>{venue.vendor_name}</strong></span></div>
          <div><MapPin size={16}/><span><small>CITY</small><strong>{venue.city}</strong></span></div>
          <div><Users size={16}/><span><small>CAPACITY</small><strong>{venue.capacity || '—'}</strong></span></div>
          <div><Building2 size={16}/><span><small>STATUS</small><strong className={isPublished ? 'green' : 'red'}>{venue.visibility}</strong></span></div>
        </div>

        {isPublished && (
          <div className="vm-warning">
            <AlertTriangle size={18}/>
            <p><strong>Important:</strong> You are about to hide this listing from the public website.</p>
          </div>
        )}

        <div className="vm-actions">
          <button className="vm-btn secondary" onClick={onClose}>Cancel</button>
          <button className={`vm-btn ${isPublished ? 'danger' : 'success'}`} onClick={onConfirm}>
            {isPublished ? <><EyeOff size={16}/> Hide Listing</> : <><Eye size={16}/> Publish Listing</>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VenueModerationModal;