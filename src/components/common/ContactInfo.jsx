import { Phone, MessageCircle, Mail } from 'lucide-react';
import { FaFacebook } from "react-icons/fa6";
import { BsInstagram } from "react-icons/bs";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import './ContactInfo.css';

const ContactInfo = () => {
    return (
        <div className="contact-info-wrapper">
            <span className="section-label">CONTACT US</span>
            <h2 className="contact-title">We'd love to <span className="accent-text-italic">hear</span><br />from <span className="accent-text-italic">you</span></h2>
            <p className="contact-desc">Questions about a venue or about listing your business? Send us a message.</p>

            <div className="contact-methods">
                <div className="contact-method-card">
                    <div className="method-icon"><Phone size={18} /></div>
                    <div>
                        <small>PHONE</small>
                        <p>[Phone number placeholder]</p>
                    </div>
                </div>

                <div className="contact-method-card">
                    <div className="method-icon"><MessageCircle size={18} /></div>
                    <div>
                        <small>WHATSAPP</small>
                        <p>[WhatsApp number placeholder]</p>
                    </div>
                </div>

                <div className="contact-method-card">
                    <div className="method-icon"><Mail size={18} /></div>
                    <div>
                        <small>EMAIL</small>
                        <p>[Email address placeholder]</p>
                    </div>
                </div>
            </div>

            <div className="contact-socials">
                <p>FOLLOW US</p>
                <div className="social-icons-row">
                    <a href="#"><FaFacebook size={18} /></a>
                    <a href="#"><BsInstagram size={18} /></a>
                    <a href="#"><FaXTwitter size={18} /></a>
                    <a href="#"><FaLinkedin size={18} /></a>
                </div>
            </div>
        </div>
    );
};

export default ContactInfo;