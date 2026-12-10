import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import './StatsSection.css';

const StatsSection = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/venues/stats');
        setStats(data.stats);
      } catch (err) {
        console.error('Failed to load stats:', err);
        setStats({ total_venues: 0, total_cities: 0, booking_commission: 0, support: '24/7' });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <section className="stats-section">
        <div className="container stats-grid">
          {[1, 2, 3, 4].map(i => (
            <div className="stat-item" key={i}>
              <h3 style={{ opacity: 0.3 }}>—</h3>
              <p style={{ opacity: 0.3 }}>LOADING</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  const displayStats = [
    { value: `${stats.total_venues}+`, label: 'PUBLISHED VENUES' },
    { value: `${stats.total_cities}`, label: 'CITIES ACTIVE' },
    { value: `${stats.booking_commission}%`, label: 'BOOKING COMMISSION' },
    { value: `${stats.support}`, label: 'BROWSE ANYTIME' },
  ];

  return (
    <section className="stats-section">
      <div className="container stats-grid">
        {displayStats.map((stat, index) => (
          <div className="stat-item" key={index}>
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;