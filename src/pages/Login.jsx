import AuthLayout from '../layouts/AuthLayout';
import AuthHero from '../components/auth/AuthHero';
import LoginForm from '../components/auth/LoginForm';

const Login = () => {
    return (
        <AuthLayout>
            <div className="auth-hero-side">
                <AuthHero />
            </div>
            <div className="auth-form-side">
                <div className="auth-form-container">
                    <LoginForm />
                </div>
            </div>
        </AuthLayout>
    );
};

export default Login;