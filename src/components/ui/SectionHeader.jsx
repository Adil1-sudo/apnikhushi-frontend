import './SectionHeader.css';

const SectionHeader = ({ label, title, subtitle, light = false, children }) => {
  return (
    <div className={`section-header-ui ${light ? 'light-mode' : ''}`}>
      <div>
        {label && <span className="section-label">{label}</span>}
        <h2 className="section-title">{title}</h2>
      </div>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      {children && <div className="section-action">{children}</div>}
    </div>
  );
};

export default SectionHeader;