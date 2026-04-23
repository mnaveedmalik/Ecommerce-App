const express = require('express');
const router = express.Router();

// Controller ko import karna
const productCtrl = require('../Controller/productController');

// NAYA: Middleware import karein
const { protect } = require('../middlewares/authMiddleware');

// 1. Public Routes (Inke liye login zaroori nahi - koi bhi dekh sakta hai)
router.get('/', productCtrl.getProducts);         // Sare products ya search ke liye
router.get('/:id', productCtrl.getSingleProduct); // Ek specific product ID se dekhne ke liye

// 2. Protected Routes (Login ke baghair ye kaam nahi honge)
router.post('/', protect, productCtrl.createProduct);      // Naya product banana
router.put('/:id', protect, productCtrl.updateProduct);    // Product edit karna
router.delete('/:id', protect, productCtrl.deleteProduct); // Product delete karna

module.exports = router;