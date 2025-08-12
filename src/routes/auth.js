// Authentication routes for Globomantics application
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Login route
router.post('/login', authController.login);

// Register route
router.post('/register', authController.register);

// Logout route
router.post('/logout', authController.logout);

// VULNERABILITY: Insecure password reset (intentional for GHAS demo)
router.get('/reset-password', authController.resetPassword);

module.exports = router;