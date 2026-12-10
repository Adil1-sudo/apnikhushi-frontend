import React, { useState, useEffect, useRef } from 'react';
import { Search, CheckCircle2, EyeOff, Eye, MoreVertical, FileEdit, X } from 'lucide-react';
import VenueModerationModal from './VenueModerationModal';
import api, { UPLOADS_URL } from '../../api/client';
import './VenueListingsTable.css';

const VenueListingsTable = ({ venues = [], counts = {}, filters = {}, onToggleVisibility, onFilterChange }) => {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState(filters.search || '');
  const [city, setCity] = useState(filters.city || '');
  const [cities, setCities] = useState([]);
  const debounceRef = useRef(null);
  const lastSentSearch = useRef(filters.search || '');

  // Load cities for dropdown
  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/admin/venues/cities');
        setCities(data.cities || []);
      } catch (err) {
        console.error('Failed to load cities:', err);
      }
    })();
  }, []);

  // Debounced search
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (search !== lastSentSearch.current) {
        lastSentSearch.current = search;
        onFilterChange({ ...filters, search });
      }
    }, 400);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const handleCityChange = (value) => {
    setCity(value);
    onFilterChange({ ...filters, city: value });
  };

  const clearAll = () => {
    setSearch('');
    setCity('');
    lastSentSearch.current = '';
    onFilterChange({ visibility: filters.visibility || '', city: '', search: '' });
  };

  const hasActiveFilters = search || city || filters.visibility;

  const visibilityIcon = (v) => {
    if (v === 'published') return <CheckCircle2 size={12} />;
    if (v === 'draft') return <FileEdit size={12} />;
    return <EyeOff size={12} />;
  };

  return (
    <div className="vl-table-card">
      <div className="vl-table-toolbar">
        <div className="vl-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search by venue name, vendor or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              style={{
                position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer', color: '#999'
              }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <select className="vl-select" value={city} onChange={(e) => handleCityChange(e.target.value)}>
          <option value="">All cities</option>
          {cities.map((c, i) => <option key={i} value={c}>{c}</option>)}
        </select>

        <select
          className="vl-select"
          value={filters.visibility || ''}
          onChange={(e) => onFilterChange({ ...filters, visibility: e.target.value })}
        >
          <option value="">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="hidden">Hidden</option>
        </select>

        {hasActiveFilters && (
          <button className="vl-clear-btn" onClick={clearAll} type="button">Clear</button>
        )}
      </div>

      <div className="vl-table-info">
        <p>
          Showing <strong>{venues.length}</strong> of <strong>{counts.all || 0}</strong> venues
          {filters.visibility && ` (filtered)`}
        </p>
        <p className="vl-live-count">
          <CheckCircle2 size={14} /> {counts.live || 0} live on website
        </p>
      </div>

      <div className="vl-table-responsive">
        <table className="vl-table">
          <thead>
            <tr>
              <th>VENUE</th><th>VENDOR</th><th>CITY</th><th>CAPACITY</th>
              <th>VISIBILITY</th><th>LAST UPDATED</th><th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {venues.map((row) => (
              <tr key={row.id}>
                <td>
                  <div className="vl-venue-cell">
                    <img
                      src={row.cover_image ? UPLOADS_URL + row.cover_image : 'https://via.placeholder.com/60'}
                      alt={row.business_name}
                    />
                    <div>
                      <strong>{row.business_name}</strong>
                      <small>{row.business_type}</small>
                    </div>
                  </div>
                </td>
                <td>{row.vendor_name}</td>
                <td>{row.city}</td>
                <td>{row.capacity || '—'}</td>
                <td>
                  <span className={`vl-status-pill ${row.visibility}`}>
                    {visibilityIcon(row.visibility)} {row.visibility}
                  </span>
                </td>
                <td>
                  <div className="vl-date-cell">
                    <strong>{row.updated_at?.split(' ')[0]}</strong>
                    <small>{row.updated_at?.split(' ')[1] || ''}</small>
                  </div>
                </td>
                <td>
                  <div className="vl-actions-cell">
                    {row.visibility === 'published' && (
                      <button className="vl-btn-mod hide" onClick={() => setSelected(row)}>
                        <EyeOff size={14} /> Hide
                      </button>
                    )}
                    {row.visibility === 'hidden' && (
                      <button className="vl-btn-mod publish" onClick={() => setSelected(row)}>
                        <Eye size={14} /> Publish
                      </button>
                    )}
                    {row.visibility === 'draft' && (
                      <span style={{ fontSize: '0.75rem', color: '#999', fontStyle: 'italic' }}>
                        Awaiting vendor
                      </span>
                    )}
                    <button className="vl-icon-btn"><MoreVertical size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {venues.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: 40, color: '#999' }}>
                  No venues match your filters
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <VenueModerationModal
          venue={selected}
          onClose={() => setSelected(null)}
          onConfirm={async () => {
            await onToggleVisibility(selected.id, selected.visibility);
            setSelected(null);
          }}
        />
      )}
    </div>
  );
};

export default VenueListingsTable;