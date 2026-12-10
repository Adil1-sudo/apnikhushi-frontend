import './Buttons.css';

export const PrimaryButton = ({ children, className = '', ...props }) => (
  <button className={`ui-btn-primary ${className}`} {...props}>{children}</button>
);

export const SecondaryButton = ({ children, className = '', ...props }) => (
  <button className={`ui-btn-secondary ${className}`} {...props}>{children}</button>
);

export const GoldButton = ({ children, className = '', ...props }) => (
  <button className={`ui-btn-gold ${className}`} {...props}>{children}</button>
);