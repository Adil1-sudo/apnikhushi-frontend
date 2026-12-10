import React, { useState, useEffect } from 'react';
import { Info } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import InquiriesStats from '../components/dashboard/InquiriesStats';
import InquiriesTable from '../components/dashboard/InquiriesTable';
import api from '../api/client';
import './CustomerInquiries.css';

const CustomerInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchInquiries = async () => {
    try {
      const { data } = await api.get('/vendor/inquiries');
      setInquiries(data.inquiries || []);
      setStats(data.stats || {});
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchInquiries(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/vendor/inquiries/${id}`, { status });
      fetchInquiries();
    } catch (err) { alert('Failed to update'); }
  };

  if (loading) return <DashboardLayout><p style={{ padding: 40 }}>Loading...</p></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="page-header-inquiries">
        <h1>Customer Inquiries</h1>
        <p>Manage and respond to customers interested in your venue.</p>
      </div>

      <div className="inquiry-alert-banner">
        <Info size={16} className="alert-icon" />
        <p>These are customer inquiries, not confirmed reservations. Contact families directly to discuss their event.</p>
      </div>

      <InquiriesStats stats={stats} />
      <InquiriesTable inquiries={inquiries} onUpdateStatus={updateStatus} />
    </DashboardLayout>
  );
};

export default CustomerInquiries;