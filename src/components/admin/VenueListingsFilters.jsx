import React from 'react';
import { LayoutGrid, CheckCircle2, EyeOff, FileEdit } from 'lucide-react';
import './VenueListingsFilters.css';

const VenueListingsFilters = ({ counts = {}, activeVisibility = '', onFilterChange }) => {
  const tabs = [
    { key: '', label: 'All venues', icon: <LayoutGrid size={16} />, count: counts.all || 0 },
    { key: 'published', label: 'Published', icon: <CheckCircle2 size={16} />, count: counts.published || 0 },
    { key: 'draft', label: 'Drafts', icon: <FileEdit size={16} />, count: counts.draft || 0 },
    { key: 'hidden', label: 'Hidden', icon: <EyeOff size={16} />, count: counts.hidden || 0 },
  ];

  return (
    <div className="vl-filter-tabs">
      {tabs.map(t => (
        <button
          key={t.key}
          type="button"
          className={`vl-filter-btn ${activeVisibility === t.key ? 'active' : ''}`}
          onClick={() => onFilterChange(t.key)}
        >
          {t.icon} {t.label} <span className="vl-count">{t.count}</span>
        </button>
      ))}
    </div>
  );
};

export default VenueListingsFilters;