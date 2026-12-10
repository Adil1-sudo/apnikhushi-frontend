import React from 'react';
import { Cookie } from 'lucide-react';
import '../components/common/LegalPage.css';

const CookiePolicy = () => {
    return (
        <div className="legal-page-wrapper">
            <section className="legal-hero">
                <div className="container">
                    <h1>Cookie <span className="accent-text-italic">Policy</span></h1>
                    <p>How ApniKhushi uses cookies and browser storage to keep the platform working.</p>
                    <span className="last-updated">Last updated: 1 June 2025</span>
                </div>
            </section>

            <div className="legal-content">
                <p className="legal-intro">
                    This Cookie Policy explains how ApniKhushi uses cookies and similar technologies (like browser local storage and session storage)
                    on our website. By using our site, you consent to the use of cookies described here.
                </p>

                <div className="legal-section">
                    <h2>1. What Are Cookies?</h2>
                    <p>
                        Cookies are small text files that websites store on your device to remember information between visits.
                        ApniKhushi uses cookies and browser storage (localStorage and sessionStorage) to keep you signed in
                        and improve your experience.
                    </p>
                </div>

                <div className="legal-section">
                    <h2>2. Cookies We Use</h2>
                    <p>
                        <strong>Essential cookies & storage:</strong> These are required for the platform to function:
                    </p>
                    <ul>
                        <li><strong>Authentication token:</strong> Keeps you signed in as a vendor or admin.</li>
                        <li><strong>User session data:</strong> Remembers your name and role so the dashboard works correctly.</li>
                        <li><strong>Remember-me preference:</strong> If you check "Remember me" on the login page, we store your session for 30 days.</li>
                        <li><strong>Remembered email:</strong> Pre-fills your email on the login page for 30 days — you can clear it from your browser settings anytime.</li>
                    </ul>
                </div>

                <div className="legal-section">
                    <h2>3. What We Do NOT Use Cookies For</h2>
                    <ul>
                        <li>We do not use third-party advertising cookies.</li>
                        <li>We do not track you across other websites.</li>
                        <li>We do not sell your browsing data to anyone.</li>
                    </ul>
                </div>

                <div className="legal-section">
                    <h2>4. Managing Cookies</h2>
                    <p>
                        You can manage or delete cookies via your browser settings. Most browsers let you:
                    </p>
                    <ul>
                        <li>View what cookies are stored and delete them individually.</li>
                        <li>Block cookies from specific sites or all sites.</li>
                        <li>Clear all cookies when the browser closes.</li>
                    </ul>
                    <p>
                        Note: If you block essential cookies, you will not be able to log in to your vendor or admin account.
                    </p>
                </div>

                <div className="legal-section">
                    <h2>5. Logging Out</h2>
                    <p>
                        Clicking "Logout" clears your authentication cookies and session data immediately.
                        Remembered emails can still be cleared via your browser settings if you wish to remove them.
                    </p>
                </div>

                <div className="legal-section">
                    <h2>6. Updates to This Policy</h2>
                    <p>
                        We may update this Cookie Policy occasionally. When we do, we will change the "Last updated" date at the top of this page.
                    </p>
                </div>

                <div className="legal-contact-box">
                    <Cookie size={22} />
                    <div>
                        <h3>Questions about cookies?</h3>
                        <p>Contact us at <a href="mailto:privacy@ApniKhushi.pk">privacy@ApniKhushi.pk</a> and we'll be happy to help.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CookiePolicy;