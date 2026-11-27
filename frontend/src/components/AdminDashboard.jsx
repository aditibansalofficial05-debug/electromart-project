import React, { useState } from 'react';
import { createProduct, deleteProduct } from '../api';

export default function AdminDashboard({ products, token, refreshProducts }) {
    const [formData, setFormData] = useState({ name: '', description: '', category: '', price: '' });
    const [imageFile, setImageFile] = useState(null);

    const handleAdd = async (e) => {
        e.preventDefault();
        const data = new FormData();
        Object.keys(formData).forEach(key => data.append(key, formData[key]));
        if (imageFile) data.append('image', imageFile);

        try {
            await createProduct(data, token);
            refreshProducts();
            setFormData({ name: '', description: '', category: '', price: '' });
            setImageFile(null);
            alert('Product added successfully!');
        } catch (err) {
            alert('Error adding product');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return;
        try {
            await deleteProduct(id, token);
            refreshProducts();
        } catch (err) {
            alert('Error deleting product');
        }
    };

    return (
        <div style={{ padding: '2rem' }}>
            <h2>Admin Product Management</h2>
            <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px', marginBottom: '2rem' }}>
                <input type="text" placeholder="Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                <input type="text" placeholder="Category" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} required />
                <input type="number" placeholder="Price" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} required />
                <textarea placeholder="Description" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required />
                <input type="file" onChange={e => setImageFile(e.target.files[0])} />
                <button type="submit">Add Product</button>
            </form>

            <h3>Existing Products</h3>
            <ul>
                {products.map(p => (
                    <li key={p._id} style={{ marginBottom: '10px', display: 'flex', gap: '15px' }}>
                        {p.name} - ${p.price}
                        <button onClick={() => handleDelete(p._id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}