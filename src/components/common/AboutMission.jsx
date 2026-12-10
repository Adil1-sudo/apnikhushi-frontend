import { Clock, Search, Store, Users } from 'lucide-react';
import './AboutMission.css';

const AboutMission = () => {
    const missions = [
        { icon: <Clock size={20} />, text: 'Save families time' },
        { icon: <Search size={20} />, text: 'Make venue discovery easier' },
        { icon: <Store size={20} />, text: 'Help local businesses establish an online presence' },
        { icon: <Users size={20} />, text: 'Connect customers with venue owners' },
    ];

    return (
        <section className="about-mission-section container">
            <div className="mission-layout">
                <div className="mission-text">
                    <span className="section-label">OUR MISSION</span>
                    <h2 className="mission-title">
                        A simpler path from<br />
                        <span className="accent-text-italic">search</span> to celebration
                    </h2>
                </div>

                <div className="mission-grid">
                    {missions.map((item, idx) => (
                        <div className="mission-card" key={idx}>
                            <div className="mission-icon-wrap">{item.icon}</div>
                            <p>{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutMission;