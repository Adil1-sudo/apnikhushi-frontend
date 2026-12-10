import React, { useState, useEffect, useCallback } from 'react';
import AdminLayout from '../layouts/AdminLayout';
import VenueListingsHeader from '../components/admin/VenueListingsHeader';
import VenueListingsFilters from '../components/admin/VenueListingsFilters';
import VenueListingsTable from '../components/admin/VenueListingsTable';
import api from '../api/client';
import './VenueListingsManagement.css';

const VenueListingsManagement = () => {
  const [venues, setVenues] = useState([]);
  const [counts, setCounts] = useState({ all: 0, published: 0, draft: 0, hidden: 0, live: 0 });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    visibility: '',
    city: '',
    search: ''
  });

  const load = useCallback(async (overrides = {}) => {
    const activeFilters = { ...filters, ...overrides };
    setLoading(true);
    try {
      const params = {};
      Object.entries(activeFilters).forEach(([k, v]) => {
        if (v && String(v).trim()) params[k] = v;
      });
      const { data } = await api.get('/admin/venues', { params });
      setVenues(data.venues || []);
      // Use backend-provided counts — these are ALWAYS global
      setCounts(data.counts || { all: 0, published: 0, draft: 0, hidden: 0, live: 0 });
      setFilters(activeFilters);
    } catch (err) {
      console.error('Failed to load venues:', err);
      setVenues([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleVisibility = async (id, currentVisibility) => {
    const next = currentVisibility === 'published' ? 'hidden' : 'published';
    try {
      await api.patch(`/admin/venues/${id}/visibility`, {
        visibility: next,
        hidden_reason: next === 'hidden' ? 'Hidden by admin' : null
      });
      await load();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update');
    }
  };

  return (
    <AdminLayout>
      <div className="vl-page">
        <VenueListingsHeader totalCount={counts.all} />

        <VenueListingsFilters
          counts={counts}
          activeVisibility={filters.visibility}
          onFilterChange={(visibility) => load({ visibility })}
        />

        {loading ? (
          <p style={{ padding: 40, textAlign: 'center', color: '#999' }}>Loading venues...</p>
        ) : (
          <VenueListingsTable
            venues={venues}
            counts={counts}
            filters={filters}
            onToggleVisibility={toggleVisibility}
            onFilterChange={(newFilters) => load(newFilters)}
          />
        )}
      </div>
    </AdminLayout>
  );
};

export default VenueListingsManagement;