import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, LogOut, HelpCircle, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/Logo.png';
import './DashboardLayout.css';

const DashboardLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => { logout(); navigate('/login'); };
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="dashboard-layout">
      <aside className={`dashboard-sidebar ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-logo-area">
          <img src={logo} alt="APNIKHUSHI" />
        </div>
        <p className="sidebar-role">VENDOR PORTAL</p>

        <nav className="sidebar-nav">
          <Link to="/vendor/profile" className={`nav-item ${location.pathname === '/vendor/profile' ? 'active' : ''}`}>
            <LayoutDashboard size={18} /> My Venue Profile
          </Link>
          <Link to="/vendor/inquiries" className={`nav-item ${location.pathname === '/vendor/inquiries' ? 'active' : ''}`}>
            <MessageSquare size={18} /> Customer Inquiries
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-box">
            <strong>Need help?</strong>
            <p>Our team can fill in your profile for you live over the phone.</p>
            <a href="tel:+923077277705">0307 7277705</a>
          </div>
          <button className="logout-btn" onClick={handleLogout}><LogOut size={18} /> Logout</button>
        </div>
      </aside>

      <div className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="topbar-left">
            <button 
            className="mobile-toggle" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
            <span className="breadcrumb">Vendor Dashboard/<b>My Venue Profile</b></span>
          </div>
          <div className="topbar-right">
            <button className="help-btn"><HelpCircle size={16} /> Help</button>
            <div className="user-profile">
              <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.full_name || 'Vendor')}&background=6E1F2E&color=fff`} alt="User" />
              <div>
                <strong>{user?.full_name || 'Vendor'}</strong>
                <span>Venue Manager</span>
              </div>
            </div>
          </div>
        </header>
        <main className="dashboard-content">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;