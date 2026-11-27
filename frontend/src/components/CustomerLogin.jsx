import React, { useState } from 'react';
import './StoreFront.css'; 

export default function CustomerLogin({ setCustomerToken, setView }) {
    const [email, setEmail] = useState(''); // Changed back to email
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5001/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }) // Sending email
            });
            
            const data = await response.json();
            
            if (response.ok) {
                setCustomerToken(data.token);
                localStorage.setItem('customerToken', data.token);
                setView('store'); 
            } else {
                setError(data.error || 'Login failed. Please try again.');
            }
        } catch (err) {
            setError('Server error. Is the backend running?');
        }
    };

    return (
        <div className="login-wrapper">
            <div className="login-card">
                <div className="login-header">
                    <span className="logo-icon">⚡</span>
                    <h2>Welcome back</h2>
                    <p>Sign in to your Electromart account.</p>
                </div>
                
                <form onSubmit={handleLogin} className="login-form">
                    {error && <div className="error-message">{error}</div>}
                    
                    <div className="form-group">
                        <label>Email Address</label>
                        <input 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                            placeholder="hello@example.com"
                        />
                    </div>
                    
                    <div className="form-group">
                        <label>Password</label>
                        <div className="password-input-wrapper">
                            <input 
                                type={showPassword ? "text" : "password"} 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                                placeholder="••••••••"
                            />
                            <button 
                                type="button" 
                                className="password-toggle-btn"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                    </div>
                    
                    <button type="submit" className="btn-primary full-width">Sign In</button>
                </form>
                
                <div className="login-footer">
                    <p>Don't have an account? <span className="explore-link" onClick={() => setView('customer-signup')} style={{cursor: 'pointer'}}>Sign up</span></p>
                    <button className="btn-secondary" onClick={() => setView('store')} style={{marginTop: '1rem'}}>
                        ← Back to Store
                    </button>
                </div>
            </div>
        </div>
    );
}