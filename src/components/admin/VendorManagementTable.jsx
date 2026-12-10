import React, { useState, useMemo } from 'react';
import { Search, Building2 } from 'lucide-react';
import VendorActionModal from '../dashboard/VendorActionModal';
import './VendorManagementTable.css';

const VendorManagementTable = ({ vendors = [], onUpdateStatus, onUpdateVendor }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selected, setSelected] = useState(null);

  const statusMap = {
    All: null,
    Pending: 'pending',
    Approved: 'active',
    Rejected: 'rejected',
    Suspended: 'suspended'
  };

  const counts = {
    All: vendors.length,
    Pending: vendors.filter(v => v.account_status === 'pending').length,
    Approved: vendors.filter(v => v.account_status === 'active').length,
    Rejected: vendors.filter(v => v.account_status === 'rejected').length,
    Suspended: vendors.filter(v => v.account_status === 'suspended').length,
  };

  const filtered = useMemo(() => {
    let list = activeFilter === 'All'
      ? vendors
      : vendors.filter(v => v.account_status === statusMap[activeFilter]);

    if (searchTerm.trim()) {
      const q = searchTerm.trim().toLowerCase();
      list = list.filter(v =>
        (v.business_name && v.business_name.toLowerCase().includes(q)) ||
        (v.full_name && v.full_name.toLowerCase().includes(q)) ||
        (v.email && v.email.toLowerCase().includes(q)) ||
        (v.phone && v.phone.toLowerCase().includes(q)) ||
        (v.vendor_code && v.vendor_code.toLowerCase().includes(q)) ||
        (v.city && v.city.toLowerCase().includes(q))
      );
    }

    return list;
  }, [vendors, activeFilter, searchTerm]);

  return (
    <div className="vendor-table-card">
      <div className="vendor-table-controls">
        <div className="vendor-filter-tabs">
          {Object.keys(statusMap).map(label => (
            <button key={label}
              className={`vendor-filter-tab ${activeFilter === label ? 'active' : ''}`}
              onClick={() => setActiveFilter(label)}>
              {label} <span className="count">{counts[label]}</span>
            </button>
          ))}
        </div>

        <div className="vendor-search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search business, owner, phone, email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="vendor-table-responsive">
        <table className="vendor-table">
          <thead>
            <tr>
              <th>BUSINESS NAME</th><th>OWNER</th><th>PHONE</th>
              <th>CITY</th><th>REGISTERED</th><th>STATUS</th><th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id}>
                <td>
                  <div className="business-cell">
                    <div className="business-icon"><Building2 size={16}/></div>
                    <strong>{row.business_name || row.full_name}</strong>
                  </div>
                </td>
                <td>{row.full_name}</td>
                <td>{row.phone}</td>
                <td>{row.city || '—'}</td>
                <td>{row.created_at?.split(' ')[0]}</td>
                <td>
                  <span className={`vendor-status-pill ${row.account_status}`}>
                    <span className="dot"></span> {row.account_status}
                  </span>
                </td>
                <td>
                  <button className="btn-vendor-action" onClick={() => setSelected(row)}>
                    {row.account_status === 'pending' ? 'Review' : 'View'}
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: 30, color: '#999' }}>
                  {searchTerm ? `No vendors match "${searchTerm}"` : 'No vendors found'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="vendor-table-footer">
        <p>
          Showing <strong>{filtered.length}</strong> of <strong>{vendors.length}</strong> vendors
          {searchTerm && ` — filtered by "${searchTerm}"`}
        </p>
      </div>

      {selected && (
        <VendorActionModal
          vendor={selected}
          onClose={() => setSelected(null)}
          onUpdateStatus={async (status, notes) => {
            await onUpdateStatus(selected.id, status, notes);
            setSelected(null);
          }}
          onUpdateVendor={async (updates) => {
            if (onUpdateVendor) {
              await onUpdateVendor(selected.id, updates);
              setSelected(null);
            }
          }}
        />
      )}
    </div>
  );
};

export default VendorManagementTable;