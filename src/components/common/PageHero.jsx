import './PageHero.css';

const PageHero = ({ badgeText, title, subtitle }) => {
    return (
        <section className="page-hero-section">
            <div className="page-hero-bg"></div>
            <div className="page-hero-overlay"></div>
            <div className="container page-hero-content">
                <span className="page-hero-badge">{badgeText}</span>
                <h1 className="page-hero-title">{title}</h1>
                <p className="page-hero-subtitle">{subtitle}</p>
            </div>
        </section>
    );
};

export default PageHero;