import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

export const fetchProducts = () => axios.get(`${API_URL}/products`);

// Updated to match the customer auth backend routes
export const loginAdmin = (credentials) => axios.post(`${API_URL}/auth/admin/login`, credentials);

export const createProduct = (data, token) => axios.post(`${API_URL}/products`, data, { headers: { Authorization: `Bearer ${token}` } });
export const deleteProduct = (id, token) => axios.delete(`${API_URL}/products/${id}`, { headers: { Authorization: `Bearer ${token}` } });