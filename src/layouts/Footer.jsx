import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, PhoneCall, HelpCircle, CheckCircle2 } from 'lucide-react';
import { FaFacebook } from "react-icons/fa6";
import { BsInstagram } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import api from '../api/client';
import logo from '../assets/Logo.png'
import './Footer.css';

const Footer = () => {
  const [cities, setCities] = useState([]);
  const [loadingCities, setLoadingCities] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/venues/cities');
        // Take latest 4 cities (backend returns sorted by total DESC, city ASC)
        setCities((data.cities || []).slice(0, 4));
      } catch (err) {
        console.error('Failed to load cities:', err);
      } finally {
        setLoadingCities(false);
      }
    })();
  }, []);

  return (
    <footer className="footer-wrapper">
      <div className="container footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <div className="logo-area">
            <img src={logo} alt="APNIKHUSHI" />
          </div>
          <p>Helping families across Pakistan discover the perfect marriage hall or marquee — and helping venue owners get found.</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook"><FaFacebook size={18}/></a>
            <a href="#" aria-label="Instagram"><BsInstagram size={18}/></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedin size={18}/></a>
            <a href="#" aria-label="Twitter"><FaXTwitter size={18}/></a>
          </div>
        </div>

        {/* Navigate */}
        <div className="footer-links">
          <h4>NAVIGATE</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/venues">Explore Venues</Link></li>
            <li><Link to="/list-venue">List Your Venue</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Cities — dynamic, latest 4 */}
        <div className="footer-links">
          <h4>CITIES</h4>
          <ul>
            {loadingCities ? (
              <li style={{ fontSize: '0.85rem', opacity: 0.6 }}>Loading...</li>
            ) : cities.length === 0 ? (
              <li style={{ fontSize: '0.85rem', opacity: 0.6 }}>Coming soon</li>
            ) : (
              cities.map((c, i) => (
                <li key={i}>
                  <Link to={`/venues?city=${encodeURIComponent(c.city)}`}>{c.city}</Link>
                </li>
              ))
            )}
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h4>CONTACT US</h4>
          <ul>
            <li><a href="tel:+923077277705"><PhoneCall size={16}/> +92 307 7277705</a></li>
            <li><a href="mailto:support@apnikhushi.com"><HelpCircle size={16}/> support@ApniKhushi.com</a></li>
            <li><CheckCircle2 size={16}/> Mon – Sat, 10am – 6pm</li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2025 ApniKhushi. All rights reserved.</p>
        <div className="footer-legal">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/cookies">Cookie Policy</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;