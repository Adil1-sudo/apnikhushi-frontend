import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';
import AdminStats from '../components/admin/AdminStats';
import VendorManagementTable from '../components/admin/VendorManagementTable';
import api from '../api/client';
import './VendorManagement.css';

const VendorManagement = () => {
  const [stats, setStats] = useState(null);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = async () => {
    setLoading(true);
    try {
      const [statsRes, vendorsRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/vendors')
      ]);
      setStats(statsRes.data.stats);
      setVendors(vendorsRes.data.vendors);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status, notes) => {
    try {
      await api.patch(`/admin/vendors/${id}/status`, {
        account_status: status,
        admin_notes: notes
      });
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  const updateVendorInfo = async (id, updates) => {
    try {
      await api.patch(`/admin/vendors/${id}`, updates);
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update vendor');
    }
  };

  if (loading) return <AdminLayout><p style={{ padding: 40 }}>Loading...</p></AdminLayout>;

  return (
    <AdminLayout>
      <div className="admin-page-header">
        <div>
          <h1>Vendor Management</h1>
          <p>Review applications and manage marriage hall owners on ApniKhushi.</p>
        </div>
        <button className="btn-add-venue" onClick={() => navigate('/admin/register-vendor')}>
          <Plus size={18}/> Create Vendor
        </button>
      </div>

      <AdminStats stats={stats} />
      <VendorManagementTable
        vendors={vendors}
        onUpdateStatus={updateStatus}
        onUpdateVendor={updateVendorInfo}
      />
    </AdminLayout>
  );
};

export default VendorManagement;