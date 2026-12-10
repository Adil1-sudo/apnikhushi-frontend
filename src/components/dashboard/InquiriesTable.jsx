import React, { useState } from 'react';
import { Search } from 'lucide-react';
import InquiryActionModal from './InquiryActionModal';
import './InquiriesTable.css';

const InquiriesTable = ({ inquiries = [], onUpdateStatus }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filters = [
    { label: 'All', count: inquiries.length },
    { label: 'New', count: inquiries.filter(i => i.status === 'new').length },
    { label: 'Contacted', count: inquiries.filter(i => i.status === 'contacted').length },
    { label: 'Closed', count: inquiries.filter(i => i.status === 'closed').length },
  ];

  const filtered = activeFilter === 'All' ? inquiries : inquiries.filter(i => i.status === activeFilter.toLowerCase());

  const initials = (name) => name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || '?';

  return (
    <div className="inquiries-table-card">
      <div className="table-controls">
        <div className="filter-tabs">
          {filters.map((f) => (
            <button key={f.label}
              className={`filter-tab ${activeFilter === f.label ? 'active' : ''}`}
              onClick={() => setActiveFilter(f.label)}>
              {f.label} <span className="count">{f.count}</span>
            </button>
          ))}
        </div>
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Search name or phone" />
        </div>
      </div>

      <div className="table-responsive">
        <table className="inquiries-table">
          <thead>
            <tr>
              <th>CUSTOMER NAME</th><th>PHONE</th><th>EVENT DATE</th>
              <th>GUESTS</th><th>INQUIRY DATE</th><th>STATUS</th><th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id}>
                <td>
                  <div className="customer-cell">
                    <div className="avatar">{initials(row.customer_name)}</div>
                    <strong>{row.customer_name}</strong>
                  </div>
                </td>
                <td>{row.customer_phone}</td>
                <td>{row.event_date || '—'}</td>
                <td>{row.guests_count || '—'}</td>
                <td>{row.created_at?.split(' ')[0]}</td>
                <td>
                  <span className={`status-pill ${row.status}`}>
                    <span className="dot"></span> {row.status}
                  </span>
                </td>
                <td>
                  <button className="btn-view-details" onClick={() => setSelected(row)}>View details</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan="7" style={{ textAlign: 'center', padding: 30, color: '#999' }}>No inquiries found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <InquiryActionModal
          inquiry={selected}
          onClose={() => setSelected(null)}
          onUpdateStatus={async (status) => {
            await onUpdateStatus(selected.id, status);
            setSelected(null);
          }}
        />
      )}
    </div>
  );
};

export default InquiriesTable;