import React, { useState } from 'react';
import { Eye, EyeOff, Key, Wand2, Mail } from 'lucide-react';
import './FormCard.css';
import './AccountCredentialsForm.css';

const AccountCredentialsForm = ({ data, onChange }) => {
  const [showPassword, setShowPassword] = useState(false);

  const generatePassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let generated = '';
    for (let i = 0; i < 14; i++) generated += chars.charAt(Math.floor(Math.random() * chars.length));
    onChange({ password: generated, confirm_password: generated });
    setShowPassword(true);
  };

  const password = data.password || '';
  const checks = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password)
  };
  const strength = Object.values(checks).filter(Boolean).length;

  return (
    <div className="form-card">
      <div className="card-header" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 16 }}>
          <div className="step-number">3</div>
          <div className="card-title-area"><h2>Vendor Account Credentials</h2><p>Used by the vendor to sign in to the Vendor Dashboard.</p></div>
        </div>
        <span className="role-badge">Role: Vendor</span>
      </div>

      <div className="form-grid full">
        <div className="form-group">
          <label>Login Email / Username <span className="req">*</span></label>
          <div className="input-icon-wrap">
            <Mail size={16} className="field-icon" />
            <input value={data.login_email} onChange={e => onChange({ login_email: e.target.value })} placeholder="Email address or username" />
          </div>
        </div>
      </div>

      <div className="form-grid" style={{ marginTop: 20 }}>
        <div className="form-group">
          <label>Password <span className="req">*</span></label>
          <div className="input-icon-wrap password-wrap">
            <Key size={16} className="field-icon" />
            <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => onChange({ password: e.target.value })} placeholder="Create a password" />
            <div className="password-actions">
              <button type="button" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <div className="password-strength-bar">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className={`bar-segment ${i <= strength ? 'active' : ''}`} />
            ))}
          </div>
          <ul className="password-checklist">
            <li className={checks.length ? 'met' : ''}>At least 8 characters</li>
            <li className={checks.upper ? 'met' : ''}>One uppercase letter</li>
            <li className={checks.lower ? 'met' : ''}>One lowercase letter</li>
            <li className={checks.number ? 'met' : ''}>One number</li>
            <li className={checks.special ? 'met' : ''}>One special character</li>
          </ul>
        </div>

        <div className="form-group">
          <label>Confirm Password <span className="req">*</span></label>
          <div className="input-icon-wrap password-wrap">
            <Key size={16} className="field-icon" />
            <input type={showPassword ? 'text' : 'password'} value={data.confirm_password} onChange={e => onChange({ confirm_password: e.target.value })} placeholder="Re-enter the password" />
          </div>
        </div>
      </div>

      <div className="generate-password-box">
        <div className="gen-info">
          <Wand2 size={20} className="gen-icon" />
          <div><strong>Generate a secure password</strong><p>Creates a 14-character password.</p></div>
        </div>
        <button type="button" className="btn-generate" onClick={generatePassword}>
          <Wand2 size={16} /> Generate
        </button>
      </div>
    </div>
  );
};

export default AccountCredentialsForm;