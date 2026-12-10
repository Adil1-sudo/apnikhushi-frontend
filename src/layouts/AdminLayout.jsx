import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Building2, LogOut, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './AdminLayout.css';

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="sidebar-logo-area">
          <div className="logo-circle">SC</div>
          <span className="logo-text">ApniKhushi</span>
        </div>
        <p className="sidebar-role">ADMIN CONSOLE</p>
        <nav className="sidebar-nav">
          <Link to="/admin/register-vendor" className={`nav-item ${location.pathname === '/admin/register-vendor' ? 'active' : ''}`}>
                        <LayoutDashboard size={18} /> RegisterVendor
          </Link>
          <Link to="/admin/vendors" className={`nav-item ${location.pathname.includes('/vendors') ? 'active' : ''}`}>
            <Users size={18} /> Vendor Management
          </Link>
          <Link to="/admin/listings" className={`nav-item ${location.pathname.includes('/listings') ? 'active' : ''}`}>
            <Building2 size={18} /> Venue Listings
          </Link>
        </nav>
        <div className="sidebar-bottom">
          <button className="logout-btn" onClick={handleLogout}><LogOut size={18} /> Logout</button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="topbar-left">
            <span className="breadcrumb">Admin Dashboard</span>
          </div>
          <div className="topbar-right">
            <button className="notification-btn"><Bell size={20} /></button>
            <div className="user-profile">
              <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.full_name || 'Admin')}&background=F3E8F4&color=7B3F81`} alt="Admin" />
              <div>
                <strong>{user?.full_name || 'Admin'}</strong>
                <span>Platform Admin</span>
              </div>
            </div>
          </div>
        </header>
        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;