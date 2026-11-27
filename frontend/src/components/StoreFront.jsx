import React from 'react';
import './StoreFront.css';

export default function StoreFront({ products, cart, toggleCart }) {
    return (
        <div className="store-wrapper" id="home">
            {/* HERO SECTION */}
            <section className="hero-section">
                <div className="hero-content">
                    <span className="eyebrow">✦ YOUR EVERYDAY TECH STORE</span>
                    <h1 className="hero-title">Good tech.<br/>Better days.</h1>
                    <p className="hero-subtitle">Discover clever gadgets and everyday essentials that make life a little easier—and a lot more fun.</p>
                    <div className="hero-buttons">
                        <button className="btn-primary">Shop new arrivals →</button>
                        <button className="btn-secondary">Why Electromart?</button>
                    </div>
                    <div className="reviews">
                        <span className="stars">★★★★★</span> Loved by 2,000+ happy customers
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="green-circle">
                        <span className="floating-badge top-badge">Your new FAVORITE SOUND</span>
                        <span className="floating-badge bottom-badge">✦ Sound that moves you</span>
                        <img src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800&auto=format&fit=crop" alt="Headphones" className="hero-image" />
                    </div>
                </div>
            </section>

            {/* FEATURES BAR */}
            <section className="features-bar">
                <div className="feature"><span>↗</span> <div><strong>Free delivery</strong><br/>On orders over ₹999</div></div>
                <div className="feature"><span>↺</span> <div><strong>Easy returns</strong><br/>30-day return window</div></div>
                <div className="feature"><span>♡</span> <div><strong>Picked with care</strong><br/>Quality you can count on</div></div>
                <div className="feature"><span>✓</span> <div><strong>Secure checkout</strong><br/>Shop with peace of mind</div></div>
            </section>

            {/* ABOUT SECTION */}
            <section className="about-section" id="about">
                <div className="about-container">
                    <div className="about-text">
                        <span className="eyebrow">Our Story</span>
                        <h2 className="section-title">Tech that fits your life.</h2>
                        <p>At Electromart, we believe that everyday technology should be beautiful, functional, and effortless. Founded on the idea that the right gadget can transform your daily routine, we carefully curate a selection of premium electronics and smart devices.</p>
                        <p>From the latest flagship smartphones to immersive audio gear, every product on our shelves is chosen for its exceptional quality, modern innovation, and ability to make your life a little brighter.</p>
                    </div>
                    <div className="about-visual">
                        <img 
                            src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80" 
                            alt="Minimalist tech setup" 
                            className="about-image" 
                        />
                    </div>
                </div>
            </section>

            {/* PRODUCT GRID */}
            <section className="products-section" id="products">
                <div className="section-header">
                    <div>
                        <span className="eyebrow">A FEW GOOD FINDS</span>
                        <h2 className="section-title">Popular right now.</h2>
                        <p>Little upgrades that make a big difference.</p>
                    </div>
                    <a href="#" className="explore-link">Explore all products →</a>
                </div>

                <div className="product-grid">
                    {products.length === 0 ? (
                        <p className="empty-state">No products available in the store right now.</p>
                    ) : (
                        products.map(product => {
                            // Check if this specific product is currently in the cart
                            const inCart = cart.some(item => item._id === product._id);

                            return (
                                <div key={product._id} className="product-card">
                                    <div className="card-image-wrapper">
                                        <span className="tag-bestseller">BESTSELLER</span>
                                        <button className="btn-wishlist">♡</button>
                                        <img 
                                            src={`http://localhost:5001/uploads/${(product.image || product.imageUrl || '').split('/').pop()}`} 
                                            alt={product.name} 
                                            className="card-image"
                                        />    
                                    </div>
                                    <div className="card-info">
                                        <div className="card-meta">
                                            <span className="card-category">{product.category}</span>
                                            <span className="card-rating">★ 5.0</span>
                                        </div>
                                        <h3 className="card-name">{product.name}</h3>
                                        <p className="card-description">{product.description}</p>
                                        <div className="card-bottom">
                                            <span className="card-price">₹{product.price.toLocaleString('en-IN')}</span>
                                            <button 
                                                className={`btn-add ${inCart ? 'in-cart' : ''}`}
                                                onClick={() => toggleCart(product)}
                                            >
                                                {inCart ? '✓' : '+'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </section>

            {/* NEWSLETTER */}
            <section className="newsletter-section">
                <div className="newsletter-box">
                    <div className="newsletter-text">
                        <span className="eyebrow">A LITTLE SOMETHING FOR YOUR INBOX</span>
                        <h2>Good things are<br/>coming your way.</h2>
                        <p>Get first dibs on new arrivals, thoughtful tips, and subscriber-only offers.</p>
                    </div>
                    <div className="newsletter-form">
                        <input type="email" placeholder="Your email address" />
                        <button className="btn-primary">Sign me up →</button>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="main-footer" id="contact">
                <div className="footer-content">
                    <div className="footer-brand">
                        <div className="logo-container"><span className="logo-icon">⚡</span> electromart</div>
                        <p>Making everyday life a little brighter,<br/>one good gadget at a time.</p>
                    </div>
                    <div className="footer-links">
                        <h4>Explore</h4>
                        <ul><li>Home</li><li>About us</li><li>Shop all</li><li>New arrivals</li></ul>
                    </div>
                    <div className="footer-links">
                        <h4>Need a hand?</h4>
                        <ul><li>Contact us</li><li>Shipping & returns</li><li>FAQs</li><li>Track your order</li></ul>
                    </div>
                    <div className="footer-links">
                        <h4>Say hello</h4>
                        <ul><li>hello@electromart.example</li><li>Mon-Sat, 10am-6pm</li></ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© 2026 Electromart. Made for everyday.</p>
                    <p>Privacy · Terms</p>
                </div>
            </footer>
        </div>
    );
}