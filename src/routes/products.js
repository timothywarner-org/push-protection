// Product management routes
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Public routes (no auth required - vulnerability)
router.get('/', productController.getAllProducts);
router.get('/search', productController.searchProducts);
router.get('/:id', productController.getProductById);

// Admin routes (should require auth but don't - vulnerability)
router.post('/', productController.createProduct);
router.put('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

// VULNERABILITY: File upload without validation (intentional for GHAS demo)
router.post('/upload', productController.uploadProductImage);

module.exports = router;