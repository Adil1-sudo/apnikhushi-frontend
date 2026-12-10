import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, LayoutGrid, Users, ChevronDown, Info, Wallet } from 'lucide-react';
import api from '../../api/client';
import './FilterSidebar.css';

const FilterSidebar = ({ filters, setFilters }) => {
  const [local, setLocal] = useState(filters);
  const [cities, setCities] = useState([]);
  const debounceRef = useRef(null);

  // Keep local in sync when parent resets filters
  useEffect(() => {
    setLocal(filters);
  }, [filters]);

  // Load cities
  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/venues/cities');
        setCities(data.cities || []);
      } catch (err) { /* ignore */ }
    })();
  }, []);

  // Immediate apply (city, type, capacity, price — non-text filters)
  const apply = (patch) => {
    const updated = { ...local, ...patch };
    setLocal(updated);
    setFilters(updated);
  };

  // Debounced apply for the search input
  const handleSearchChange = (value) => {
    setLocal(prev => ({ ...prev, search: value }));
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setFilters(prev => ({ ...prev, search: value }));
    }, 400);
  };

  // Immediate apply when Enter pressed
  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (debounceRef.current) clearTimeout(debounceRef.current);
      setFilters(prev => ({ ...prev, search: local.search || '' }));
    }
  };

  const clearAll = () => {
    const empty = {
      city: '', venue_type: '', min_capacity: '', max_capacity: '',
      min_price: '', max_price: '', search: ''
    };
    setLocal(empty);
    setFilters(empty);
  };

  const capacityOptions = [
    { label: 'Any capacity', value: '', min: '', max: '' },
    { label: 'Up to 200 guests', value: '0-200', min: '', max: 200 },
    { label: '200–500 guests', value: '200-500', min: 200, max: 500 },
    { label: '500–1000 guests', value: '500-1000', min: 500, max: 1000 },
    { label: 'More than 1000 guests', value: '1000+', min: 1000, max: '' },
  ];

  const currentCapacityValue = (() => {
    if (local.min_capacity && local.max_capacity) return `${local.min_capacity}-${local.max_capacity}`;
    if (local.min_capacity && !local.max_capacity) return '1000+';
    if (!local.min_capacity && local.max_capacity) return '0-200';
    return '';
  })();

  const priceOptions = [
    { label: 'Any price', min: '', max: '' },
    { label: 'Under Rs 1,500 / head', min: '', max: 1500 },
    { label: 'Rs 1,500 – 2,500 / head', min: 1500, max: 2500 },
    { label: 'Rs 2,500 – 4,000 / head', min: 2500, max: 4000 },
    { label: 'Above Rs 4,000 / head', min: 4000, max: '' },
  ];

  const currentPriceValue = (() => {
    if (local.min_price && local.max_price) return `${local.min_price}-${local.max_price}`;
    if (local.min_price && !local.max_price) return '4000+';
    if (!local.min_price && local.max_price) return '0-1500';
    return '';
  })();

  return (
    <aside className="filter-sidebar">
      <div className="filter-header">
        <h2><LayoutGrid size={18} /> Refine your search</h2>
        <button className="clear-btn" onClick={clearAll}>Clear all</button>
      </div>

      {/* Search — live/debounced */}
      <div className="filter-group">
        <label>VENUE NAME</label>
        <div className="input-with-icon">
          <Search size={16} className="field-icon" />
          <input
            type="text"
            placeholder="e.g. Noor Mahal"
            value={local.search || ''}
            onChange={(e) => handleSearchChange(e.target.value)}
            onKeyDown={handleSearchKeyDown}
          />
        </div>
      </div>

      {/* City */}
      <div className="filter-group">
        <label>CITY</label>
        <div className="input-with-icon select-style">
          <MapPin size={16} className="field-icon" />
          <select
            value={local.city || ''}
            onChange={(e) => apply({ city: e.target.value })}
          >
            <option value="">All cities</option>
            {cities.map((c, i) => (
              <option key={i} value={c.city}>{c.city}</option>
            ))}
          </select>
          <ChevronDown size={16} className="dropdown-arrow" />
        </div>
      </div>

      {/* Venue type */}
      <div className="filter-group">
        <label>VENUE TYPE</label>
        <div className="input-with-icon select-style">
          <LayoutGrid size={16} className="field-icon" />
          <select
            value={local.venue_type || ''}
            onChange={(e) => apply({ venue_type: e.target.value })}
          >
            <option value="">All types</option>
            <option value="marquee">Marquee</option>
            <option value="banquet_hall">Banquet Hall</option>
            <option value="marriage_hall">Marriage Hall</option>
            <option value="lawn">Lawn</option>
          </select>
          <ChevronDown size={16} className="dropdown-arrow" />
        </div>
      </div>

      {/* Guest Capacity */}
      <div className="filter-group">
        <label>GUEST CAPACITY</label>
        <div className="capacity-options">
          {capacityOptions.map((opt, i) => (
            <label key={i} className={`capacity-radio ${currentCapacityValue === opt.value ? 'active' : ''}`}>
              <input
                type="radio"
                name="capacity"
                checked={currentCapacityValue === opt.value}
                onChange={() => apply({ min_capacity: opt.min, max_capacity: opt.max })}
              />
              <Users size={16} /> {opt.label}
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="filter-group">
        <label>PRICE RANGE (per head)</label>
        <div className="capacity-options">
          {priceOptions.map((opt, i) => {
            const valueKey = `${opt.min}-${opt.max}`;
            const isActive = currentPriceValue === (
              opt.min && opt.max ? valueKey :
              opt.min && !opt.max ? '4000+' :
              !opt.min && opt.max ? '0-1500' : ''
            );
            return (
              <label key={i} className={`capacity-radio ${isActive ? 'active' : ''}`}>
                <input
                  type="radio"
                  name="price"
                  checked={isActive}
                  onChange={() => apply({ min_price: opt.min, max_price: opt.max })}
                />
                <Wallet size={16} /> {opt.label}
              </label>
            );
          })}
        </div>
      </div>

      <button className="btn-clear-filters" onClick={clearAll}>Clear filters</button>

      <div className="info-box">
        <div className="info-title"><Info size={14} /> Live listings</div>
        <p>All venues shown are published by their owners on ApniKhushi.</p>
      </div>
    </aside>
  );
};

export default FilterSidebar;