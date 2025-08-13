// Main application entry point for Globomantics secure web application
const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const mongoose = require('mongoose');
const TEST_KEY = "sk_live_OV5JL4JKzvDC8HurgBiBt4Ee";
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const productRoutes = require('./routes/products');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// VULNERABILITY: Weak helmet configuration (intentional for GHAS demo)
app.use(helmet({
    contentSecurityPolicy: false, // Disabled CSP - security vulnerability
    frameguard: false // Allows clickjacking - security vulnerability
}));

// VULNERABILITY: Overly permissive CORS (intentional for GHAS demo)
app.use(cors({
    origin: '*', // Allows any origin - security vulnerability
    credentials: true
}));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// Body parser middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// VULNERABILITY: Weak session configuration (intentional for GHAS demo)
app.use(session({
    secret: 'weak-secret-123', // Hardcoded weak secret - security vulnerability
    resave: true,
    saveUninitialized: true,
    cookie: {
        secure: false, // Not using secure cookies - security vulnerability
        httpOnly: false, // XSS vulnerability
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// Static files
app.use(express.static(path.join(__dirname, '../public')));

// Database connection (MongoDB)
const connectDB = async () => {
    try {
        // VULNERABILITY: Connection string exposed (intentional for GHAS demo)
        const dbUri = process.env.DB_URI || 'mongodb://admin:password123@localhost:27017/globomantics';
        await mongoose.connect(dbUri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            useCreateIndex: true
        });
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('Database connection error:', error);
        // VULNERABILITY: Exposing sensitive error details
        console.error('Full error stack:', error.stack);
    }
};

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);

// Home route
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Globomantics - Secure Application Platform',
        user: req.session.user || null
    });
});

// VULNERABILITY: Information disclosure in error handling (intentional for GHAS demo)
app.get('/debug', (req, res) => {
    // Exposes sensitive system information
    res.json({
        environment: process.env,
        nodeVersion: process.version,
        platform: process.platform,
        memory: process.memoryUsage(),
        uptime: process.uptime()
    });
});

// VULNERABILITY: Path traversal (intentional for GHAS demo - mentioned in demo-runbook.md)
app.get('/view', (req, res) => {
    const fs = require('fs');
    const { file } = req.query;

    if (!file) {
        return res.status(400).send('File parameter required');
    }

    try {
        // DANGEROUS: Direct file access without validation
        // Example vulnerable URL: /view?file=../../etc/hosts
        const filePath = path.join(__dirname, '../public/', file);
        const content = fs.readFileSync(filePath, 'utf8');

        res.send(`<pre>${content}</pre>`);
    } catch (error) {
        // VULNERABILITY: Error message disclosure
        res.status(500).send(`Error reading file: ${error.message}`);
    }
});

// 404 handler
app.use((req, res, next) => {
    res.status(404).render('error', {
        message: 'Page not found',
        error: { status: 404 }
    });
});

// Error handler
app.use((err, req, res, next) => {
    // VULNERABILITY: Stack trace exposure in production (intentional for GHAS demo)
    res.status(err.status || 500).render('error', {
        message: err.message,
        error: err, // Exposes full error object including stack trace
        stack: err.stack // Explicitly exposes stack trace
    });
});

// Start server
const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Globomantics server running on port ${PORT}`);
        console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
};

startServer();

module.exports = app;
