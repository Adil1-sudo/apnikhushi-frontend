import React from 'react';
import { ShieldCheck } from 'lucide-react';
import '../components/common/LegalPage.css';

const PrivacyPolicy = () => {
    return (
        <div className="legal-page-wrapper">
            <section className="legal-hero">
                <div className="container">
                    <h1>Privacy <span className="accent-text-italic">Policy</span></h1>
                    <p>How ApniKhushi collects, uses, and protects your personal information.</p>
                    <span className="last-updated">Last updated: 1 June 2025</span>
                </div>
            </section>

            <div className="legal-content">
                <p className="legal-intro">
                    ApniKhushi ("we", "our", "us") is a digital marketplace connecting families with wedding venues across Pakistan.
                    We respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy
                    explains what we collect, why we collect it, and how you can control it.
                </p>

                <div className="legal-section">
                    <h2>1. Information We Collect</h2>
                    <p>We collect the following types of information:</p>
                    <ul>
                        <li><strong>Account information:</strong> Name, email address, phone number, and password (hashed) — provided by vendors or created by our admin team.</li>
                        <li><strong>Venue information:</strong> Business name, address, capacity, facilities, packages, photos, and other details vendors choose to publish.</li>
                        <li><strong>Inquiry information:</strong> When a family submits an inquiry, we collect their name, phone number, email (optional), event date, guest count, and message.</li>
                        <li><strong>Technical information:</strong> IP address, browser type, device type, and pages visited — collected automatically for security and analytics.</li>
                    </ul>
                </div>

                <div className="legal-section">
                    <h2>2. How We Use Your Information</h2>
                    <ul>
                        <li>To create and manage your vendor account and publish your venue listing.</li>
                        <li>To connect families with venue owners — inquiry details are shared only with the venue you contacted.</li>
                        <li>To verify vendor identity and prevent fraud.</li>
                        <li>To respond to your support requests and improve our platform.</li>
                        <li>To send service-related notifications (e.g., new inquiries, account status changes).</li>
                    </ul>
                </div>

                <div className="legal-section">
                    <h2>3. How We Share Information</h2>
                    <p>
                        <strong>Vendor listings</strong> (business name, address, phone, packages, photos) are visible to the public — this is the purpose of the marketplace.
                    </p>
                    <p>
                        <strong>Family inquiries</strong> are shared only with the venue they contacted. We do not sell, rent, or share your data with third parties for marketing purposes.
                    </p>
                    <p>We may disclose information if required by law or to protect the rights and safety of ApniKhushi, its users, or the public.</p>
                </div>

                <div className="legal-section">
                    <h2>4. Data Security</h2>
                    <p>
                        We use industry-standard security measures including password hashing (bcrypt), HTTPS encryption in transit, and role-based access control.
                        However, no system is 100% secure — please keep your account credentials private.
                    </p>
                </div>

                <div className="legal-section">
                    <h2>5. Data Retention</h2>
                    <p>
                        We retain your account and venue information for as long as your account is active. Inquiries are kept for a reasonable period to help venues track their leads.
                        You may request deletion of your account at any time.
                    </p>
                </div>

                <div className="legal-section">
                    <h2>6. Your Rights</h2>
                    <p>You have the right to:</p>
                    <ul>
                        <li>Access, update, or correct your personal information at any time through your dashboard.</li>
                        <li>Request deletion of your account and associated data.</li>
                        <li>Withdraw consent for optional communications.</li>
                    </ul>
                </div>

                <div className="legal-section">
                    <h2>7. Cookies</h2>
                    <p>
                        We use essential cookies and browser storage to keep you logged in and remember preferences.
                        For more information, see our <a href="/cookies">Cookie Policy</a>.
                    </p>
                </div>

                <div className="legal-section">
                    <h2>8. Contact Us</h2>
                    <p>If you have questions about this Privacy Policy, please reach out to us.</p>
                </div>

                <div className="legal-contact-box">
                    <ShieldCheck size={22} />
                    <div>
                        <h3>Questions about privacy?</h3>
                        <p>Email us at <a href="mailto:privacy@ApniKhushi.pk">privacy@ApniKhushi.pk</a> or write to Office 12, Sharif Road, Sadiqabad, Punjab, Pakistan.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;