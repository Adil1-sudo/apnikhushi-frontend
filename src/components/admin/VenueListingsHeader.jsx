import React from 'react';
import { Building2 } from 'lucide-react';
import './VenueListingsHeader.css';

const VenueListingsHeader = ({ totalCount = 0 }) => {
  return (
    <div className="vl-header">
      <div className="vl-header-left">
        <span className="vl-section-label">MARRIAGE HALLS & MARQUEES</span>
        <h1>Venue Listings Management</h1>
        <p>Review all venue listings published by vendors. Hide a listing if it violates guidelines.</p>
      </div>
      <div className="vl-header-stats">
        <div className="vl-stat-chip"><Building2 size={16}/><strong>{totalCount}</strong><span>Total Venues</span></div>
      </div>
    </div>
  );
};

export default VenueListingsHeader;