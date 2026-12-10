import React from 'react';
import { FileText } from 'lucide-react';
import '../components/common/LegalPage.css';

const TermsConditions = () => {
    return (
        <div className="legal-page-wrapper">
            <section className="legal-hero">
                <div className="container">
                    <h1>Terms & <span className="accent-text-italic">Conditions</span></h1>
                    <p>The rules and agreements for using ApniKhushi as a family or as a venue owner.</p>
                    <span className="last-updated">Last updated: 1 June 2025</span>
                </div>
            </section>

            <div className="legal-content">
                <p className="legal-intro">
                    Welcome to ApniKhushi. By using our platform — whether as a family searching for a venue or as a venue owner listing one —
                    you agree to the terms below. Please read them carefully.
                </p>

                <div className="legal-section">
                    <h2>1. About ApniKhushi</h2>
                    <p>
                        ApniKhushi is a marketplace that connects families with marriage halls, marquees, banquets, and lawns across Pakistan.
                        We do not own or operate any venue. We do not handle bookings, payments, or event logistics — all such arrangements are made directly
                        between you and the venue owner.
                    </p>
                </div>

                <div className="legal-section">
                    <h2>2. Use of the Platform</h2>
                    <ul>
                        <li>You must be at least 18 years old to use this platform.</li>
                        <li>You agree to provide accurate information when submitting an inquiry or registering as a vendor.</li>
                        <li>You may not use the platform for any unlawful, fraudulent, or abusive purpose.</li>
                        <li>You may not scrape, copy, or resell venue data without permission.</li>
                    </ul>
                </div>

                <div className="legal-section">
                    <h2>3. Venue Listings (For Vendors)</h2>
                    <ul>
                        <li>Vendors are fully responsible for the accuracy of their business information, photos, pricing, and availability.</li>
                        <li>Listings must not contain false, misleading, or offensive content.</li>
                        <li>Venue photos must depict the actual venue — stock photos that misrepresent are prohibited.</li>
                        <li>ApniKhushi may hide or remove any listing that violates these rules or receives credible complaints.</li>
                        <li>Vendors are solely responsible for honoring the pricing and packages they publish.</li>
                    </ul>
                </div>

                <div className="legal-section">
                    <h2>4. Inquiries & Bookings (For Families)</h2>
                    <ul>
                        <li>Submitting an inquiry does <strong>not</strong> create a booking or reserve a date.</li>
                        <li>All bookings, deposits, and agreements are strictly between the family and the venue owner.</li>
                        <li>We recommend verifying the venue in person before making any payment.</li>
                        <li>ApniKhushi is not responsible for cancellations, disputes, or losses arising from venue transactions.</li>
                    </ul>
                </div>

                <div className="legal-section">
                    <h2>5. Account Security</h2>
                    <p>
                        You are responsible for keeping your password confidential. Any activity under your account is your responsibility.
                        Notify us immediately at <a href="mailto:support@ApniKhushi.pk">support@ApniKhushi.pk</a> if you suspect unauthorized access.
                    </p>
                </div>

                <div className="legal-section">
                    <h2>6. Content Ownership</h2>
                    <p>
                        Vendors retain ownership of photos and descriptions they upload. By uploading, you grant ApniKhushi a non-exclusive, royalty-free
                        license to display this content on the platform and in marketing materials.
                    </p>
                </div>

                <div className="legal-section">
                    <h2>7. Limitation of Liability</h2>
                    <p>
                        ApniKhushi is provided "as is." We make no guarantees regarding venue quality, availability, or accuracy of information
                        provided by vendors. To the maximum extent permitted by Pakistani law, ApniKhushi shall not be liable for any indirect,
                        incidental, or consequential damages arising from the use of our platform.
                    </p>
                </div>

                <div className="legal-section">
                    <h2>8. Changes to Terms</h2>
                    <p>
                        We may update these Terms from time to time. Material changes will be communicated via email or an in-app notice.
                        Continued use of the platform after changes constitutes acceptance of the updated Terms.
                    </p>
                </div>

                <div className="legal-section">
                    <h2>9. Governing Law</h2>
                    <p>
                        These Terms are governed by the laws of the Islamic Republic of Pakistan. Any disputes will be subject to the jurisdiction of
                        the courts of Punjab, Pakistan.
                    </p>
                </div>

                <div className="legal-contact-box">
                    <FileText size={22} />
                    <div>
                        <h3>Questions about our Terms?</h3>
                        <p>Contact <a href="mailto:legal@ApniKhushi.pk">legal@ApniKhushi.pk</a> or write to us at Office 12, Sharif Road, Sadiqabad, Punjab, Pakistan.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsConditions;