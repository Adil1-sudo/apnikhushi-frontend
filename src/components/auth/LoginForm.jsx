import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Building,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  LifeBuoy,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { loadRememberedEmail, saveRememberedEmail } from '../../utils/rememberedLogin';
import './LoginForm.css';

const LoginForm = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const saved = loadRememberedEmail();
    if (saved) setEmail(saved);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password, rememberMe);
      saveRememberedEmail(email);
      const from = location.state?.from?.pathname;
      if (from) navigate(from, { replace: true });
      else if (user.role === 'admin') navigate('/admin/vendors');
      else navigate('/vendor/profile');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-form-wrapper">
      <div className="login-header-icon">
        <Building size={24} />
      </div>

      <h2 className="login-title">
        Welcome Back, Venue<br />Partner.
      </h2>

      <p className="login-subtitle">
        Sign in to manage your marriage hall or marquee on ApniKhushi.
      </p>

      {error && (
        <div className="login-error-box">
          <AlertCircle size={16} /> {error}
        </div>
      )}

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>

          <div className="input-with-icon">
            <Mail size={18} className="field-icon" />

            <input
              type="email"
              placeholder="you@venue.pk"
              style={{ border: 'none' }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <div className="label-row">
            <label>Password</label>

            <Link to="" className="forgot-link">
              Forgot password?
            </Link>
          </div>

          <div className="input-with-icon">
            <Lock size={18} className="field-icon" />

            <input
              type={showPassword ? 'text' : 'password'}
              style={{ border: 'none' }}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <label className="remember-me">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />

          <span>Remember me on this device</span>
        </label>

        <button
          type="submit"
          className="btn-login-submit"
          disabled={loading}
        >
          {loading ? (
            'Logging in...'
          ) : (
            <>
              Login <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>

      <div className="login-support-box">
        <div className="support-icon">
          <LifeBuoy size={20} />
        </div>

        <p>
          Trouble signing in? <a href="#">Contact support</a>
        </p>
      </div>

      <div className="login-footer">
        <span className="secure-badge">
          <Lock size={12} /> Secure vendor access
        </span>

        <span>© 2025 ApniKhushi</span>
      </div>
    </div>
  );
};

export default LoginForm;
