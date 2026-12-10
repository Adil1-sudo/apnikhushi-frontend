import './ListVenueSteps.css';

const ListVenueSteps = () => {
    const steps = [
        { num: '01', title: 'Submit your business details', desc: 'Fill in the short form below. It takes about two minutes.' },
        { num: '02', title: 'Our team verifies your information', desc: 'We may call or WhatsApp you to confirm your details.' },
        { num: '03', title: 'Your venue profile gets published', desc: 'Your hall appears on ApniKhushi with photos and facilities.' },
        { num: '04', title: 'Customers discover and contact your business', desc: 'Families reach you directly by call or WhatsApp.' },
    ];

    return (
        <section className="steps-section-dark">
            <div className="container text-center">
                <span className="section-label gold-label">HOW IT WORKS</span>
                <h2 className="steps-main-title">Four steps to go <span className="accent-text-italic">live</span></h2>

                <div className="steps-grid">
                    {steps.map((step, idx) => (
                        <div className="dark-step-card" key={idx}>
                            <div className="step-number">{step.num}</div>
                            <h3>{step.title}</h3>
                            <p>{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ListVenueSteps;