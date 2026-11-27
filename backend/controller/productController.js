const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        console.error("GET PRODUCTS ERROR:", err); 
        res.status(500).json({ error: 'Server error fetching products' });
    }
};

exports.createProduct = async (req, res) => {
    try {
        const newProduct = new Product({
            ...req.body,
            // Change 'imageUrl' to 'image' here:
            image: req.file ? `/uploads/${req.file.filename}` : ''
        });
        await newProduct.save();
        res.status(201).json(newProduct);
    } catch (err) {
        res.status(400).json({ error: 'Failed to create product' });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Product deleted' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete product' });
    }
};