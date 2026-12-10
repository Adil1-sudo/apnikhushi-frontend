import { MapPin, PhoneCall, HelpCircle, CheckCircle2 } from 'lucide-react';
import { FaFacebook } from "react-icons/fa6";
import { BsInstagram } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="container footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <div className="logo-area">
            <div className="logo-circle">SC</div>
            <span className="logo-text">ApniKhushi</span>
          </div>
          <p>Helping families across Pakistan discover the perfect marriage hall or marquee — and helping venue owners get found.</p>
          <div className="social-links">
            <a href="#"><FaFacebook size={18}/></a>
            <a href="#"><BsInstagram size={18}/></a>
            <a href="#"><FaLinkedin size={18}/></a>
            <a href="#"><FaXTwitter size={18}/></a>
          </div>
        </div>
        
        {/* Links */}
        <div className="footer-links">
          <h4>NAVIGATE</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/venues">Explore Venues</a></li>
            <li><a href="/list-venue">List Your Venue</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        
        <div className="footer-links">
          <h4>CITIES</h4>
          <ul>
            <li><a href="#">Sadiqabad</a></li>
            <li><a href="#">Rahim Yar Khan</a></li>
            <li><a href="#">Bahawalpur</a></li>
            <li><a href="#">Multan</a></li>
          </ul>
        </div>
        
        {/* Contact */}
        <div className="footer-contact">
          <h4>CONTACT US</h4>
          <ul>
            <li><MapPin size={16}/> Office 12, Sharif Road, Sadiqabad, Punjab, Pakistan</li>
            <li><PhoneCall size={16}/> +92 300 1234567</li>
            <li><HelpCircle size={16}/> hello@ApniKhushi.pk</li>
            <li><CheckCircle2 size={16}/> Mon – Sat, 10am – 6pm</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© 2025 ApniKhushi. All rights reserved. Featured venues are fictional demonstrations.</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;