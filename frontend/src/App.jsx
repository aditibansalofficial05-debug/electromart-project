import React, { useState, useEffect } from 'react';
import { fetchProducts } from './api';
import Navbar from './components/Navbar';
import StoreFront from './components/StoreFront';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import CustomerLogin from './components/CustomerLogin';
import './index.css';
import CustomerSignup from './components/CustomerSignup';

export default function App() {
    // --- STATE MANAGEMENT ---
    // 'view' controls which page is currently visible on the screen
    const [view, setView] = useState('store');
    
    // 'products' holds the list of items fetched from the MongoDB database
    const [products, setProducts] = useState([]);
    
    // Auth states hold the JWT tokens. We check localStorage first to see if they are already logged in.
    const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
    const [customerToken, setCustomerToken] = useState(localStorage.getItem('customerToken') || '');
    
    // 'cart' holds an array of product objects that the user has selected
    const [cart, setCart] = useState([]);

    // --- DATA FETCHING ---
    // This function calls our backend API to get all products and saves them to state
    const loadProducts = async () => {
        try {
            const res = await fetchProducts();
            setProducts(res.data);
        } catch (error) {
            console.error("Error loading products", error);
        }
    };

    // useEffect runs once when the app first loads to fetch the products immediately
    useEffect(() => {
        loadProducts();
    }, []);

    // --- AUTHENTICATION ---
    // Clears all tokens from state and local storage, then sends the user back to the storefront
    const handleLogout = () => {
        setToken('');
        setCustomerToken('');
        localStorage.removeItem('adminToken');
        localStorage.removeItem('customerToken');
        setView('store');
    };

    // --- CART LOGIC ---
    // This function adds an item if it's missing, or removes it if it's already in the cart
    const toggleCart = (product) => {
        setCart((prevCart) => {
            // Check if the clicked product's ID is already inside the cart array
            const isInCart = prevCart.some(item => item._id === product._id);
            
            if (isInCart) {
                // If it IS in the cart, remove it by filtering it out
                return prevCart.filter(item => item._id !== product._id);
            } else {
                // If it IS NOT in the cart, keep the existing cart items and add the new product to the end
                return [...prevCart, product];
            }
        });
    };

    // --- RENDER UI ---
    return (
        <div className="app-container">
            {/* The Navbar is always visible. We pass it the cart length so it can update the badge number. */}
            <Navbar 
                view={view} 
                token={token} 
                setView={setView} 
                handleLogout={handleLogout} 
                cartCount={cart.length} 
            />

            {/* Conditional Rendering: Only the component that matches the current 'view' state will be shown */}
            
            {view === 'store' && (
                <StoreFront 
                    products={products} 
                    cart={cart} 
                    toggleCart={toggleCart} 
                />
            )}
            
            {view === 'login' && (
                <AdminLogin setToken={setToken} setView={setView} />
            )}
            
            {view === 'admin' && (
                <AdminDashboard products={products} token={token} refreshProducts={loadProducts} />
            )}
            
            {view === 'customer-login' && (
                <CustomerLogin setCustomerToken={setCustomerToken} setView={setView} />
            )}

            {view === 'customer-signup' && (
                <CustomerSignup setView={setView} />
            )}
            
        </div>
    );
}