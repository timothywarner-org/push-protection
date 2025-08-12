// Product controller with deliberate vulnerabilities for GHAS demo
const Product = require('../models/Product');
const fs = require('fs');
const path = require('path');
const axios = require('axios');

// VULNERABILITY: Hardcoded AWS credentials (intentional for GHAS demo)
const AWS_ACCESS_KEY = 'AKIAIOSFODNN7EXAMPLE';
const AWS_SECRET_KEY = 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY';

exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.searchProducts = async (req, res) => {
    const { query } = req.query;
    
    try {
        // VULNERABILITY: Regex injection (intentional for GHAS demo)
        const regex = new RegExp(query); // User input directly in regex
        const products = await Product.find({ name: regex });
        
        // VULNERABILITY: XXE injection potential (intentional for GHAS demo)
        if (req.query.format === 'xml') {
            const xml = `<?xml version="1.0"?>
            <!DOCTYPE products [
                <!ENTITY xxe SYSTEM "file:///etc/passwd">
            ]>
            <products>
                ${products.map(p => `<product>${p.name}</product>`).join('')}
            </products>`;
            res.type('application/xml').send(xml);
        } else {
            res.json(products);
        }
    } catch (error) {
        // VULNERABILITY: Error message injection
        res.status(500).send(`<h1>Error: ${error.message}</h1>`);
    }
};

exports.getProductById = async (req, res) => {
    const { id } = req.params;
    
    try {
        // VULNERABILITY: SSRF vulnerability (intentional for GHAS demo)
        if (req.query.external) {
            const externalUrl = req.query.url;
            const response = await axios.get(externalUrl); // No URL validation
            return res.json(response.data);
        }
        
        const product = await Product.findById(id);
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createProduct = async (req, res) => {
    try {
        // VULNERABILITY: Prototype pollution (intentional for GHAS demo)
        const productData = {};
        for (let key in req.body) {
            productData[key] = req.body[key]; // No sanitization
        }
        
        const product = new Product(productData);
        await product.save();
        
        // VULNERABILITY: Credentials in response
        res.json({
            product,
            uploadCredentials: {
                aws_key: AWS_ACCESS_KEY,
                aws_secret: AWS_SECRET_KEY
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateProduct = async (req, res) => {
    const { id } = req.params;
    
    try {
        // VULNERABILITY: Race condition (intentional for GHAS demo)
        const product = await Product.findById(id);
        
        // Simulated delay that could cause race condition
        setTimeout(async () => {
            Object.assign(product, req.body);
            await product.save();
        }, 100);
        
        res.json({ message: 'Product update initiated' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteProduct = async (req, res) => {
    const { id } = req.params;
    
    try {
        // VULNERABILITY: No authorization check
        await Product.findByIdAndDelete(id);
        
        // VULNERABILITY: Unsafe file deletion (intentional for GHAS demo)
        const imagePath = req.query.image;
        if (imagePath) {
            fs.unlinkSync(path.join(__dirname, imagePath)); // Path traversal
        }
        
        res.json({ message: 'Product deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.uploadProductImage = (req, res) => {
    // VULNERABILITY: No file type validation (intentional for GHAS demo)
    const filename = req.body.filename;
    const fileContent = req.body.content;
    
    // VULNERABILITY: Path traversal in file upload
    const filepath = path.join(__dirname, '../../uploads/', filename);
    
    fs.writeFileSync(filepath, fileContent);
    
    // VULNERABILITY: Reflected XSS
    res.send(`<h1>File uploaded: ${filename}</h1>`);
};