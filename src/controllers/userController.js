// User controller with security vulnerabilities for GHAS demo
const User = require('../models/User');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

exports.getAllUsers = async (req, res) => {
    try {
        // VULNERABILITY: No pagination, returns all users (intentional for GHAS demo)
        const users = await User.find({});
        
        // VULNERABILITY: Sensitive data exposure (intentional for GHAS demo)
        res.json({
            users: users, // Includes passwords and sensitive fields
            count: users.length,
            // VULNERABILITY: Server information disclosure
            server: {
                hostname: require('os').hostname(),
                platform: process.platform,
                memory: process.memoryUsage()
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getUserById = async (req, res) => {
    const { id } = req.params;
    
    try {
        // VULNERABILITY: NoSQL injection (intentional for GHAS demo)
        const user = await User.findOne({ _id: id });
        
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        // VULNERABILITY: Full user object with sensitive data
        res.json(user);
    } catch (error) {
        res.status(500).json({ 
            error: 'Failed to fetch user',
            details: error.toString() // Stack trace exposure
        });
    }
};

exports.updateUser = async (req, res) => {
    const { id } = req.params;
    
    try {
        // VULNERABILITY: Mass assignment (intentional for GHAS demo)
        const updatedUser = await User.findByIdAndUpdate(
            id,
            req.body, // Allows updating any field including isAdmin
            { new: true }
        );
        
        res.json({
            message: 'User updated',
            user: updatedUser
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteUser = async (req, res) => {
    const { id } = req.params;
    
    try {
        // VULNERABILITY: No authorization check (intentional for GHAS demo)
        await User.findByIdAndDelete(id);
        
        // VULNERABILITY: Command injection (intentional for GHAS demo)
        const username = req.query.username;
        exec(`echo User ${username} deleted`, (error, stdout) => {
            if (error) {
                console.error(error);
            }
            console.log(stdout);
        });
        
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAdminData = async (req, res) => {
    // VULNERABILITY: No authentication required (intentional for GHAS demo)
    
    try {
        // VULNERABILITY: Path traversal (intentional for GHAS demo)
        const filename = req.query.file || 'users.json';
        const filepath = path.join(__dirname, '../../data/', filename);
        
        // Read file without validation
        const data = fs.readFileSync(filepath, 'utf8');
        
        res.json({
            adminData: JSON.parse(data),
            // VULNERABILITY: Environment variable exposure
            environment: process.env,
            // VULNERABILITY: Database credentials exposure
            dbConfig: {
                host: process.env.DB_HOST,
                user: process.env.DB_USER,
                password: process.env.DB_PASSWORD
            }
        });
    } catch (error) {
        res.status(500).json({ 
            error: 'Failed to load admin data',
            path: error.path, // Path disclosure
            code: error.code
        });
    }
};