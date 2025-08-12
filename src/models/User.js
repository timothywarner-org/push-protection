// User model for Globomantics application
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        // VULNERABILITY: No uniqueness constraint (intentional for GHAS demo)
    },
    email: {
        type: String,
        required: true,
        // VULNERABILITY: No email validation (intentional for GHAS demo)
    },
    password: {
        type: String,
        required: true,
        // VULNERABILITY: No minimum length requirement (intentional for GHAS demo)
    },
    isAdmin: {
        type: Boolean,
        default: false
    },
    apiKey: {
        type: String,
        // VULNERABILITY: Storing API keys in database (intentional for GHAS demo)
        default: 'sk-' + Math.random().toString(36).substring(7)
    },
    creditCard: {
        // VULNERABILITY: Storing sensitive financial data (intentional for GHAS demo)
        number: String,
        cvv: String,
        expiry: String
    },
    socialSecurityNumber: {
        // VULNERABILITY: Storing SSN (intentional for GHAS demo)
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    // VULNERABILITY: No field encryption (intentional for GHAS demo)
    timestamps: true
});

// VULNERABILITY: Password stored in plain text or weak hash
userSchema.methods.comparePassword = function(password) {
    return this.password === password; // Plain text comparison
};

module.exports = mongoose.model('User', userSchema);