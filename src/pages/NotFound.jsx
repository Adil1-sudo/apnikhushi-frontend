import { Link } from 'react-router-dom';
import { Home, Search, ArrowRight, MapPin } from 'lucide-react';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="notfound-page">
      <div className="notfound-bg"></div>
      <div className="notfound-overlay"></div>

      <div className="container notfound-content">
        <div className="notfound-badge">
          <MapPin size={14} />
          404 · PAGE NOT FOUND
        </div>

        <div className="notfound-code">404</div>

        <h1 className="notfound-title">
          This page seems to have<br />
          <span className="accent-text-italic">moved on.</span>
        </h1>

        <p className="notfound-desc">
          Like every wedding, sometimes things move around. The page you're looking for doesn't exist,
          or it may have been taken down by its owner.
        </p>

        <div className="notfound-actions">
          <Link to="/" className="nf-btn primary">
            <Home size={18} /> Back to Home
          </Link>
          <Link to="/venues" className="nf-btn secondary">
            <Search size={18} /> Explore Venues <ArrowRight size={16} />
          </Link>
        </div>

        <div className="notfound-help">
          <p>Looking for something specific?</p>
          <div className="notfound-links">
            <Link to="/about">About Us</Link>
            <span>·</span>
            <Link to="/contact">Contact Us</Link>
            <span>·</span>
            <Link to="/list-venue">List Your Venue</Link>
            <span>·</span>
            <Link to="/login">Vendor Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;