import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, Users, Building2, LogOut, Bell, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';
import './AdminLayout.css';

const AdminLayout = ({ children }) => {
 const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [unreadContacts, setUnreadContacts] = useState(0);

  // Poll unread contact messages every 60s
  useEffect(() => {
    const fetchUnread = async () => {
      try {
        const { data } = await api.get('/admin/stats');
        setUnreadContacts(data.stats?.contacts?.unread_contacts || 0);
      } catch (_) {}
    };
    fetchUnread();
    const interval = setInterval(fetchUnread, 60000);
    return () => clearInterval(interval);
  }, [location.pathname]);

  const handleLogout = () => { logout(); navigate('/login'); };
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="admin-layout">
      <aside className={`admin-sidebar ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-logo-area">
          <img src="/Logo.png" alt="ApniKhushi Logo" />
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
          <Link
            to="/admin/contact-messages"
            className={`nav-item ${location.pathname.includes('/contact-messages') ? 'active' : ''}`}
          >
            <MessageSquare size={18} /> Contact Messages
            {unreadContacts > 0 && <span className="badge">{unreadContacts}</span>}
          </Link>
        </nav>
        <div className="sidebar-bottom">
          <button className="logout-btn" onClick={handleLogout}><LogOut size={18} /> Logout</button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="topbar-left">
            <button 
            className="mobile-toggle" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
            <span className="breadcrumb">Admin Dashboard</span>
          </div>
          <div className="topbar-right">
             <button
              className="notification-btn"
              onClick={() => navigate('/admin/contact-messages')}
              title="Contact Messages"
            >
              <Bell size={20} />
              {unreadContacts > 0 && (
                <span
                  style={{
                    position: 'absolute', top: 4, right: 4,
                    background: 'var(--color-rejected)', color: 'white',
                    borderRadius: '50%', width: 16, height: 16,
                    fontSize: '0.6rem', fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}
                >
                  {unreadContacts > 9 ? '9+' : unreadContacts}
                </span>
              )}
            </button>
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