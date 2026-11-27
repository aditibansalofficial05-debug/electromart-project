const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Admin Login (Hardcoded for simplicity as before)
exports.loginAdmin = (req, res) => {
    const { username, password } = req.body;
    
    // This will print to your backend terminal so we can see what is happening!
    console.log("--- LOGIN ATTEMPT ---");
    console.log("What the frontend sent:", username, password);
    console.log("What the .env file has:", process.env.ADMIN_USER, process.env.ADMIN_PASS);
    console.log("---------------------");

    if (username === process.env.ADMIN_USER && password === process.env.ADMIN_PASS) {
        const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token, role: 'admin' });
    } else {
        res.status(401).json({ error: 'Invalid admin credentials' });
    }
};

// Customer Register
exports.registerCustomer = async (req, res) => {
    try {
        // Changed to expect name, email, and password from the frontend
        const { name, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Saving the user with name and email instead of username
        const newUser = new User({ name, email, password: hashedPassword });
        await newUser.save();
        
        res.status(201).json({ message: 'Customer registered successfully' });
    } catch (err) {
        res.status(400).json({ error: 'Registration failed (email might already exist)' });
    }
};

// Customer Login
exports.loginCustomer = async (req, res) => {
    try {
        // Changed to extract email instead of username
        const { email, password } = req.body;
        
        // Find the user in the database by their email
        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ error: 'Invalid credentials' });
        
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

        const token = jwt.sign({ id: user._id, role: 'customer' }, process.env.JWT_SECRET, { expiresIn: '1h' });
        
        // Return the email and name in the success response
        res.json({ token, email: user.email, name: user.name, role: 'customer' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
};