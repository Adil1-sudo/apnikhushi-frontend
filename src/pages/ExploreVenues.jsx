import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import ExploreHeader from '../components/common/ExploreHeader';
import FilterSidebar from '../components/common/FilterSidebar';
import ExploreVenueCard from '../components/common/ExploreVenueCard';
import api from '../api/client';
import './ExploreVenues.css';

const ExploreVenues = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const abortRef = useRef(null);

  const [filters, setFilters] = useState({
    city: searchParams.get('city') || '',
    venue_type: searchParams.get('venue_type') || '',
    min_capacity: searchParams.get('min_capacity') || '',
    max_capacity: searchParams.get('max_capacity') || '',
    min_price: searchParams.get('min_price') || '',
    max_price: searchParams.get('max_price') || '',
    search: searchParams.get('search') || ''
  });

  // Sync URL when filters change
  useEffect(() => {
    const params = {};
    Object.entries(filters).forEach(([k, v]) => { if (v) params[k] = v; });
    setSearchParams(params, { replace: true });
  }, [filters, setSearchParams]);

  // Fetch venues on filter change (with abort for stale requests)
  useEffect(() => {
    // Cancel any pending request
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    (async () => {
      setLoading(true);
      try {
        const params = {};
        Object.entries(filters).forEach(([k, v]) => { if (v) params[k] = v; });

        const { data } = await api.get('/venues', {
          params,
          signal: controller.signal
        });
        setVenues(data.venues || []);
      } catch (err) {
        if (err.name !== 'CanceledError' && err.code !== 'ERR_CANCELED') {
          console.error('Failed to load venues:', err);
          setVenues([]);
        }
      } finally {
        // Only stop the spinner if this wasn't an aborted request
        if (!controller.signal.aborted) setLoading(false);
      }
    })();

    return () => controller.abort();
  }, [filters]);

  const clearAll = () => {
    setFilters({
      city: '', venue_type: '', min_capacity: '', max_capacity: '',
      min_price: '', max_price: '', search: ''
    });
  };

  return (
    <div className="explore-page-wrapper">
      <ExploreHeader count={venues.length} />
      <div className="container explore-layout">
        <div className="explore-sidebar-col">
          <FilterSidebar filters={filters} setFilters={setFilters} />
        </div>
        <div className="explore-main-col">
          <div className="explore-topbar">
            <p>
              <strong>{venues.length}</strong> venue{venues.length !== 1 ? 's' : ''} found
              {filters.city ? ` in ${filters.city}` : ''}
              {filters.search ? ` matching "${filters.search}"` : ''}
            </p>
          </div>

          {loading ? (
            <p style={{ padding: 40, textAlign: 'center', color: '#999' }}>Loading venues...</p>
          ) : venues.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center', color: '#777' }}>
              <p style={{ marginBottom: 8, fontSize: '1rem' }}>No venues match your filters.</p>
              <button
                onClick={clearAll}
                style={{ color: '#6E1F2E', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="explore-grid">
              {venues.map(v => <ExploreVenueCard key={v.id} venue={v} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExploreVenues;