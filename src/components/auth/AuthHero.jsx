import { Link } from 'react-router-dom';
import { Briefcase, FileText, Image as ImageIcon } from 'lucide-react';
import './AuthHero.css';

const AuthHero = () => {
    return (
        <>
            <div className="auth-hero-bg"></div>
            <div className="auth-hero-overlay"></div>

            <div className="auth-hero-content">
                {/* Logo */}
                <Link to="/" className="auth-logo">
                    <div className="logo-circle">SC</div>
                    <span className="logo-text">ApniKhushi</span>
                </Link>

                {/* Bottom Text Area */}
                <div className="auth-hero-bottom">
                    <div className="vendor-portal-badge">
                        <Briefcase size={14} /> VENDOR PORTAL
                    </div>

                    <h1 className="auth-hero-title">
                        Your venue, <span className="accent-text-italic">every</span><br />
                        <span className="accent-text-italic">celebration</span> it hosts.
                    </h1>
                    <p className="auth-hero-desc">
                        Manage your listing, update packages and respond to families planning their big day — all from one place.
                    </p>

                    <div className="auth-hero-features">
                        <div className="feature-item">
                            <div className="feature-icon"><Briefcase size={16} /></div>
                            <span>Booking<br />enquiries</span>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon"><FileText size={16} /></div>
                            <span>Packages<br />& pricing</span>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon"><ImageIcon size={16} /></div>
                            <span>Gallery<br />& listing</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AuthHero;