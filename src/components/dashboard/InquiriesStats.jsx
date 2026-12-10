import React from 'react';
import { MessageSquare, Bell, Phone, CheckCircle } from 'lucide-react';
import './InquiriesStats.css';

const InquiriesStats = ({ stats = {} }) => {
  const cards = [
    { label: 'Total inquiries', value: stats.total || 0, icon: <MessageSquare size={20} />, colorClass: 'purple' },
    { label: 'New inquiries', value: stats.new_count || 0, icon: <Bell size={20} />, colorClass: 'gold' },
    { label: 'Contacted', value: stats.contacted_count || 0, icon: <Phone size={20} />, colorClass: 'green' },
    { label: 'Closed', value: stats.closed_count || 0, icon: <CheckCircle size={20} />, colorClass: 'gray' },
  ];

  return (
    <div className="stats-grid-inquiries">
      {cards.map((stat, idx) => (
        <div className="stat-card" key={idx}>
          <div className="stat-card-top">
            <span className="stat-label">{stat.label}</span>
            <div className={`stat-icon-wrap ${stat.colorClass}`}>{stat.icon}</div>
          </div>
          <div className="stat-value">{stat.value}</div>
        </div>
      ))}
    </div>
  );
};

export default InquiriesStats;