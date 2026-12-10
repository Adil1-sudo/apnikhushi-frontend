import React from 'react';
import { Users, UserCheck, Hourglass, Building2, MessageSquare } from 'lucide-react';
import './AdminStats.css';

const AdminStats = ({ stats }) => {
  const v = stats?.vendors || {};
  const vn = stats?.venues || {};
  const inq = stats?.inquiries || {};

  const cards = [
    { label: 'Total vendors', value: v.total_vendors || 0, icon: <Users size={20}/>, colorClass: 'pink' },
    { label: 'Approved vendors', value: v.approved_vendors || 0, icon: <UserCheck size={20}/>, colorClass: 'green' },
    { label: 'Pending applications', value: v.pending_vendors || 0, icon: <Hourglass size={20}/>, colorClass: 'gold' },
    { label: 'Published venues', value: vn.published_venues || 0, icon: <Building2 size={20}/>, colorClass: 'blue' },
    { label: 'Customer inquiries', value: inq.total_inquiries || 0, icon: <MessageSquare size={20}/>, colorClass: 'red' },
  ];

  return (
    <div className="admin-stats-grid">
      {cards.map((stat, idx) => (
        <div className="admin-stat-card" key={idx}>
          <div className={`admin-stat-icon ${stat.colorClass}`}>{stat.icon}</div>
          <div className="admin-stat-info">
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminStats;