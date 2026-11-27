import React from 'react';
import './StoreFront.css'; 

export default function Navbar({ view, token, setView, handleLogout, cartCount }) {
    return (
        <header>
            {/* Top Promo Banner */}
            <div className="promo-banner">
                ⚡ WEEKEND SPECIAL: Get 20% off your first order <a href="#" className="promo-link">Shop the offer →</a>
            </div>

            <nav className="main-nav">
                {/* Clickable Logo */}
                <div className="logo-container" onClick={() => setView('store')} style={{ cursor: 'pointer' }}>
                    <span className="logo-icon">⚡</span>
                    <span className="logo-text">electromart</span>
                </div>
                
                {/* Center Navigation Links */}
                <ul className="nav-links">
                    <li><a href="#about">About</a></li>
                    <li><a href="#products">Products</a></li>
                    <li><a href="#contact">Contact</a></li>
                    <li><a href="#home" className={view === 'store' ? "active" : ""} onClick={() => setView('store')}>Home</a></li>
                </ul>

                {/* Actions & Dynamic Admin Logic */}
                <div className="nav-actions">
                    <button className="icon-btn" onClick={() => setView('customer-login')}>
                        👤 Account
                    </button>
                    <button className="icon-btn">🛒 Cart <span className="cart-badge">{cartCount}</span></button>
                    
                    <div className="admin-controls" style={{ display: 'flex', gap: '15px', borderLeft: '1px solid #e5e5e5', paddingLeft: '15px' }}>
                        {view !== 'store' && (
                            <button className="admin-link-small icon-btn" onClick={() => setView('store')}>Storefront</button>
                        )}
                        {view === 'store' && !token && (
                            <button className="admin-link-small icon-btn" onClick={() => setView('login')}>Admin Login</button>
                        )}
                        {token && view !== 'admin' && (
                            <button className="admin-link-small icon-btn" onClick={() => setView('admin')}>Dashboard</button>
                        )}
                        {token && (
                            <button className="admin-link-small icon-btn" onClick={handleLogout}>Logout</button>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    );
}