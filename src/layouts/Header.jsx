import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MapPin, Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="header-wrapper">
      <div className="container header-container">
        {/* Logo */}
        <Link to="/" className="logo-area">
          <div className="logo-circle">SC</div>
          <span className="logo-text">ApniKhushi</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/venues" className="nav-link">Explore Venues</NavLink>
          <NavLink to="/list-venue" className="nav-link">List Your Venue</NavLink>
          <NavLink to="/about" className="nav-link">About Us</NavLink>
          <NavLink to="/contact" className="nav-link">Contact</NavLink>
        </nav>

        {/* Right Side: CTA & Mobile Toggle */}
        <div className="header-actions">
          <Link to="/list-venue" className="btn-primary-outline nav-btn">
            <MapPin size={16} /> List Your Venue
          </Link>
          
          <button 
            className="mobile-toggle" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;