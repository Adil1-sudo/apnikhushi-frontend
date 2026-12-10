import PageHero from '../components/common/PageHero';
import ContactInfo from '../components/common/ContactInfo';
import ContactForm from '../components/common/ContactForm';
import './Contact.css';

const Contact = () => {
    return (
        <div className="contact-page">
            <PageHero
                badgeText="CONTACT US"
                title={<>Get in <span className="accent-text-italic" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-accent)' }}>Touch.</span></>}
                subtitle="We're here to help you plan the perfect event or list your beautiful venue. Reach out to us today."
            />

            <div className="container contact-section-container">
                <div className="contact-grid-layout">
                    <ContactInfo />
                    <ContactForm />
                </div>
            </div>
        </div>
    );
};

export default Contact;