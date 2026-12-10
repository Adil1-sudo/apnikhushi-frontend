import PageHero from '../components/common/PageHero';
import AboutMission from '../components/common/AboutMission';
import AboutHowWeHelp from '../components/common/AboutHowWeHelp';

const About = () => {
    return (
        <div className="about-page">
            <PageHero
                badgeText="ABOUT ApniKhushi"
                title={<>Making Wedding Venue<br /><span className="accent-text-italic" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-accent)' }}>Discovery Easier.</span></>}
                subtitle="ApniKhushi is a local digital platform connecting families with marriage halls and marquees, starting in Sadiqabad, Pakistan."
            />
            <AboutMission />
            <AboutHowWeHelp />
        </div>
    );
};

export default About;