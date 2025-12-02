import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate login
        if (email && password) {
            login({ name: email.split('@')[0], email });
            navigate(-1); // Go back to previous page
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-left">
                    <h2>Login</h2>
                    <p>Get access to your Orders, Wishlist and Recommendations</p>
                    <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/login_img_c4a81e.png" alt="Login Banner" />
                </div>
                <div className="login-right">
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <input
                                type="email"
                                placeholder="Enter Email/Mobile number"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <input
                                type="password"
                                placeholder="Enter Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <p className="terms">By continuing, you agree to Flipkart's Terms of Use and Privacy Policy.</p>
                        <button type="submit" className="login-submit-btn">Login</button>
                        <div className="new-user">
                            <span className="link">New to Flipkart? Create an account</span>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
