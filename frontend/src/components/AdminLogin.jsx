import React, { useState } from 'react';
import { loginAdmin } from '../api';
import './StoreFront.css'; // Added so the toggle button CSS works here too

export default function AdminLogin({ setToken, setView }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await loginAdmin({ username, password });
            setToken(res.data.token);
            localStorage.setItem('adminToken', res.data.token);
            setView('admin');
        } catch (err) {
            console.error("REAL ERROR:", err); 
            setError('Invalid credentials');
        }
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '400px', margin: 'auto' }}>
            <h2>Admin Login</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input 
                    type="text" 
                    placeholder="Username" 
                    onChange={e => setUsername(e.target.value)} 
                    required 
                    style={{ padding: '0.8rem', boxSizing: 'border-box' }}
                />
                
                <div className="password-input-wrapper">
                    <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="Password" 
                        onChange={e => setPassword(e.target.value)} 
                        required 
                        style={{ width: '100%', padding: '0.8rem', boxSizing: 'border-box' }}
                    />
                    <button 
                        type="button" 
                        className="password-toggle-btn"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? 'Hide' : 'Show'}
                    </button>
                </div>
                
                <button type="submit" style={{ padding: '0.8rem', marginTop: '0.5rem' }}>Login</button>
            </form>
        </div>
    );
}