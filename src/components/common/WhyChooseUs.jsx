import { Building2, LayoutGrid, PhoneCall } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
    const features = [
        { icon: <Building2 size={24} />, num: '01', title: 'Discover venues in one place', desc: 'No more driving from hall to hall. Browse every listed marriage hall and marquee in your city from a single, beautifully organised directory.' },
        { icon: <LayoutGrid size={24} />, num: '02', title: 'Compare facilities and packages', desc: 'See capacity, parking, catering, décor, air-conditioning and per-head packages side by side so you can decide with confidence.' },
        { icon: <PhoneCall size={24} />, num: '03', title: 'Contact venue owners directly', desc: 'Call or WhatsApp the owner straight from the listing. No middlemen, no hidden commissions — just honest conversations.' },
    ];

    return (
        <section className="why-section">
            <div className="container text-center">
                <SectionHeader
                    label="WHY ApniKhushi?"
                    title={<>Planning a wedding starts<br />with the <span className="accent-text-italic">right venue</span></>}
                    light
                />
                <div className="features-grid">
                    {features.map((feat, idx) => (
                        <div className="feature-card dark-card" key={idx}>
                            <div className="icon-wrapper gold-icon-bg">{feat.icon}</div>
                            <span className="feature-num">{feat.num}</span>
                            <h3>{feat.title}</h3>
                            <p>{feat.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;