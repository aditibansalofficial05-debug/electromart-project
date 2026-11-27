 const express = require('express');
const router = express.Router();
const { loginAdmin, registerCustomer, loginCustomer } = require('../controller/authController');

router.post('/admin/login', loginAdmin);
router.post('/register', registerCustomer);
router.post('/login', loginCustomer);

module.exports = router;