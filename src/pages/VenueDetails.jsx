import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/client';
import VenueHero from '../components/common/VenueHero';
import VenueGallery from '../components/common/VenueGallery';
import VenueAbout from '../components/common/VenueAbout';
import VenueFacilities from '../components/common/VenueFacilities';
import VenuePackages from '../components/common/VenuePackages';
import VenueLocation from '../components/common/VenueLocation';
import VenueInquiry from '../components/common/VenueInquiry';
import SimilarVenues from '../components/common/SimilarVenues';
import './VenueDetails.css';

const VenueDetails = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.get(`/venues/${id}`);
        setData(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Venue not found');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return (
      <div style={{ padding: '120px 20px', textAlign: 'center', minHeight: '60vh' }}>
        <p style={{ color: '#77716F' }}>Loading venue details...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div style={{ padding: '120px 20px', textAlign: 'center', minHeight: '60vh' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', color: 'var(--color-primary-hover)', marginBottom: 12 }}>
          Venue not available
        </h2>
        <p style={{ color: '#77716F', marginBottom: 24 }}>{error}</p>
        <Link to="/venues" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
          ← Back to all venues
        </Link>
      </div>
    );
  }

  return (
    <div className="venue-details-page">
      <VenueHero venue={data.venue} />
      <VenueGallery images={data.images} cover={data.venue.cover_image} />
      <VenueAbout venue={data.venue} />
      <VenueFacilities venue={data.venue} />
      <VenuePackages packages={data.packages} venue={data.venue} />
      <VenueLocation venue={data.venue} />
      <VenueInquiry venueId={data.venue.id} />
      <SimilarVenues venues={data.similar} />
    </div>
  );
};

export default VenueDetails;