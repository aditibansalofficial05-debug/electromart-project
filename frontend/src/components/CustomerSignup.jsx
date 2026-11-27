import React, { useState } from 'react';
import './StoreFront.css';

export default function CustomerSignup({ setView }) {
    const [name, setName] = useState(''); // Changed back to name
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5001/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password }) // Sending name and email
            });
            
            const data = await response.json();
            
            if (response.ok) {
                setSuccess(true);
                setTimeout(() => setView('customer-login'), 2000);
            } else {
                setError(data.error || 'Signup failed. Please try again.');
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
                    <h2>Create an account</h2>
                    <p>Join Electromart to track orders and save your cart.</p>
                </div>
                
                {success ? (
                    <div className="success-message" style={{textAlign: 'center', color: 'green', marginBottom: '1rem'}}>
                        Account created successfully! Redirecting to login...
                    </div>
                ) : (
                    <form onSubmit={handleSignup} className="login-form">
                        {error && <div className="error-message">{error}</div>}
                        
                        <div className="form-group">
                            <label>Full Name</label>
                            <input 
                                type="text" 
                                value={name} 
                                onChange={(e) => setName(e.target.value)} 
                                required 
                                placeholder="Jane Doe"
                            />
                        </div>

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
                                    minLength="6"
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
                        
                        <button type="submit" className="btn-primary full-width">Sign Up</button>
                    </form>
                )}
                
                <div className="login-footer">
                    <p>Already have an account? <span className="explore-link" onClick={() => setView('customer-login')} style={{cursor: 'pointer'}}>Sign in</span></p>
                    <button className="btn-secondary" onClick={() => setView('store')} style={{marginTop: '1rem'}}>
                        ← Back to Store
                    </button>
                </div>
            </div>
        </div>
    );
}