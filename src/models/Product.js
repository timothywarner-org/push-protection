// Product model for Globomantics application
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        // VULNERABILITY: No HTML sanitization (intentional for GHAS demo)
    },
    price: {
        type: Number,
        required: true,
        // VULNERABILITY: No validation for negative prices
    },
    category: {
        type: String
    },
    imageUrl: {
        type: String,
        // VULNERABILITY: No URL validation (intentional for GHAS demo)
    },
    stock: {
        type: Number,
        default: 0
    },
    // VULNERABILITY: Storing sensitive business data
    costPrice: {
        type: Number
    },
    supplierApiKey: {
        type: String
    },
    internalNotes: {
        type: String
    }
}, {
    timestamps: true
});

// VULNERABILITY: No input sanitization in methods
productSchema.methods.updateStock = function(quantity) {
    this.stock += quantity; // No validation
    return this.save();
};

module.exports = mongoose.model('Product', productSchema);