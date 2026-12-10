import React from 'react';
import { MapPin, Clock, Eye, CheckCircle2, EyeOff, FileEdit } from 'lucide-react';
import { UPLOADS_URL } from '../../api/client';
import './ProfileHeader.css';

const ProfileHeader = ({ venue }) => {
  const updated = venue?.updated_at ? new Date(venue.updated_at).toLocaleString() : '—';

  const statusConfig = {
    published: { label: 'Published', icon: <CheckCircle2 size={12}/>, cls: 'published' },
    hidden: { label: 'Hidden by Admin', icon: <EyeOff size={12}/>, cls: 'hidden' },
    draft: { label: 'Draft — Not Public', icon: <FileEdit size={12}/>, cls: 'draft' },
  }[venue?.visibility] || { label: 'Unknown', icon: null, cls: 'draft' };

  return (
    <div className="profile-header-card">
      <div className="header-main">
        <div className="venue-thumb">
          <img
            src={venue?.cover_image ? UPLOADS_URL + venue.cover_image : 'https://via.placeholder.com/200x200?text=No+Image'}
            alt={venue?.business_name}
          />
        </div>
        <div className="venue-info">
          <div className="title-row">
            <h1>{venue?.business_name}</h1>
            <span className={`status-badge ${statusConfig.cls}`}>
              {statusConfig.icon} {statusConfig.label}
            </span>
          </div>
          <div className="meta-info">
            <span><MapPin size={14}/> {venue?.area || '—'}, {venue?.city || '—'}</span>
            <span><Clock size={14}/> Last updated: {updated}</span>
          </div>
        </div>
        {venue?.visibility === 'published' && (
          <button className="btn-preview" onClick={() => window.open(`/venues/${venue.id}`, '_blank')}>
            <Eye size={16}/> Preview
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfileHeader;