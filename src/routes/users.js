// User management routes
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Get all users - no authentication required (vulnerability)
router.get('/', userController.getAllUsers);

// Get user by ID
router.get('/:id', userController.getUserById);

// Update user
router.put('/:id', userController.updateUser);

// Delete user
router.delete('/:id', userController.deleteUser);

// VULNERABILITY: Admin endpoint without auth (intentional for GHAS demo)
router.get('/admin/all', userController.getAdminData);

module.exports = router;