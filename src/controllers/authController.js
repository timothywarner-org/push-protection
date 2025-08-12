// Authentication controller with deliberate vulnerabilities for GHAS demo
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const crypto = require('crypto');

// VULNERABILITY: Hardcoded secret (intentional for GHAS demo)
const JWT_SECRET = 'super-secret-key-123';
const API_KEY = 'sk-1234567890abcdef'; // Hardcoded API key

exports.login = async (req, res) => {
    const { username, password } = req.body;
    
    try {
        // VULNERABILITY: SQL Injection prone query (intentional for GHAS demo)
        const query = `SELECT * FROM users WHERE username = '${username}'`;
        console.log('Executing query:', query); // Information leakage
        
        // Simulated user lookup (would be database in real app)
        const user = await User.findOne({ username });
        
        if (!user) {
            return res.status(401).json({ 
                error: 'Invalid credentials',
                // VULNERABILITY: Username enumeration (intentional for GHAS demo)
                detail: 'Username not found in database'
            });
        }
        
        // VULNERABILITY: Weak password comparison (intentional for GHAS demo)
        if (password === user.password) { // Plain text comparison
            // Generate token with hardcoded secret
            const token = jwt.sign(
                { id: user.id, username: user.username },
                JWT_SECRET,
                { expiresIn: '24h' }
            );
            
            // VULNERABILITY: Token in URL (intentional for GHAS demo)
            res.redirect(`/dashboard?token=${token}&user=${username}`);
        } else {
            res.status(401).json({ error: 'Invalid password' });
        }
    } catch (error) {
        // VULNERABILITY: Error detail exposure (intentional for GHAS demo)
        res.status(500).json({ 
            error: 'Login failed',
            details: error.message,
            stack: error.stack
        });
    }
};

exports.register = async (req, res) => {
    const { username, password, email } = req.body;
    
    try {
        // VULNERABILITY: No input validation (intentional for GHAS demo)
        // VULNERABILITY: Weak password hashing (intentional for GHAS demo)
        const hashedPassword = crypto.createHash('md5').update(password).digest('hex');
        
        const newUser = new User({
            username,
            password: hashedPassword, // MD5 is cryptographically broken
            email,
            // VULNERABILITY: Default admin privilege (intentional for GHAS demo)
            isAdmin: req.body.isAdmin || false
        });
        
        await newUser.save();
        
        // VULNERABILITY: Sensitive data in response (intentional for GHAS demo)
        res.json({
            message: 'User registered successfully',
            user: newUser, // Includes password hash
            apiKey: API_KEY // Exposes API key
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.logout = (req, res) => {
    // VULNERABILITY: No session invalidation (intentional for GHAS demo)
    res.json({ message: 'Logged out' });
};

exports.resetPassword = async (req, res) => {
    const { email } = req.query;
    
    // VULNERABILITY: Password reset without authentication (intentional for GHAS demo)
    const newPassword = 'password123'; // Hardcoded password
    
    try {
        // VULNERABILITY: Mass assignment (intentional for GHAS demo)
        await User.updateOne({ email }, req.body);
        
        // VULNERABILITY: Password in response (intentional for GHAS demo)
        res.json({
            message: 'Password reset successful',
            newPassword: newPassword,
            email: email
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};