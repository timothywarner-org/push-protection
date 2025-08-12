# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is the **Globomantics Secure Application Platform** - a deliberately vulnerable Node.js/Express web application designed for educational purposes to demonstrate GitHub Advanced Security (GHAS) features. The application contains intentional security vulnerabilities to showcase how GHAS detects and prevents common security issues.

## Development Commands

### Core Development Tasks
- `npm install` - Install all dependencies
- `npm run dev` - Start development server with nodemon (auto-reload)
- `npm start` - Start production server
- `npm test` - Run Jest tests with Supertest
- `npm run test:watch` - Run tests in watch mode
- `npm run lint` - Run ESLint code analysis
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run security` - Run npm audit security scan

### GitHub Advanced Security Setup
- `chmod +x enable-ghas.sh && ./enable-ghas.sh` - Enable GHAS features via GitHub CLI
- Check GitHub Actions workflows in `.github/workflows/` for automated security scanning

### Azure Deployment
- `az deployment group create --resource-group globomantics-rg --template-file deploy-azure.bicep --parameters @deploy-azure.parameters.json` - Deploy to Azure using Bicep template

## Project Architecture

### Application Structure
```
src/
├── index.js              # Main application entry point
├── routes/               # Express route definitions
│   ├── auth.js          # Authentication routes
│   ├── users.js         # User management routes
│   └── products.js      # Product management routes
├── controllers/          # Business logic controllers
│   ├── authController.js
│   ├── userController.js
│   └── productController.js
├── models/              # MongoDB/Mongoose models
│   ├── User.js
│   └── Product.js
└── middleware/          # Custom Express middleware

public/                  # Static files (CSS, JavaScript)
views/                   # EJS templates
tests/                   # Jest test files
.github/workflows/       # GitHub Actions for security scanning
```

### Key Technologies
- **Backend Framework**: Express.js 4.17.1 (deliberately vulnerable version)
- **Database**: MongoDB with Mongoose ODM
- **Template Engine**: EJS
- **Testing**: Jest with Supertest
- **Linting**: ESLint with security plugin
- **Security Scanning**: CodeQL, Dependabot, Secret Scanning

## Security Vulnerability Patterns

**IMPORTANT**: This repository contains deliberately vulnerable code for educational purposes. All vulnerabilities are clearly marked with comments.

### Common Vulnerability Locations
- **Authentication Issues**: `src/controllers/authController.js` (lines 8, 12, 25, 95)
- **Injection Vulnerabilities**: Various controllers (SQL, NoSQL, Command, Regex injection)
- **XSS Vulnerabilities**: `views/index.ejs`, `public/js/app.js`, `src/controllers/productController.js`
- **Sensitive Data Exposure**: Throughout application (API keys, environment variables, stack traces)
- **Configuration Issues**: `src/index.js` (CORS, security headers, session config)

### GHAS Detection Expectations
When working with this codebase, expect GHAS to detect:
- 20+ CodeQL security findings
- 15+ dependency vulnerabilities
- 10+ secret scanning alerts
- Various security scorecard issues

## Development Guidelines

### When Working on This Repository
1. **Never fix the deliberate vulnerabilities** unless specifically asked to demonstrate remediation
2. **Maintain educational value** - all vulnerabilities serve a teaching purpose
3. **Document new vulnerabilities** with clear comments explaining the security issue
4. **Reference OWASP/CWE classifications** when adding security-related code
5. **Ensure GHAS can detect** any new vulnerabilities introduced

### Code Modification Rules
- **DO**: Add new educational vulnerabilities with proper documentation
- **DO**: Improve documentation and learning materials
- **DO**: Enhance GitHub Actions workflows for better security scanning
- **DO NOT**: Fix existing vulnerabilities without clear educational purpose
- **DO NOT**: Remove vulnerability comments or documentation
- **DO NOT**: Add production-ready security measures that would hide vulnerabilities

### Testing Approach
- Tests are designed to validate vulnerable behavior for demonstration
- Some tests intentionally fail or show insecure patterns
- Use `npm test` to run the educational test suite
- Tests document what GHAS should detect in each vulnerable code section

## Environment Configuration

### Required Environment Variables
- `NODE_ENV`: development/staging/production
- `PORT`: Application port (default: 3000)
- `DB_URI`: MongoDB connection string
- `JWT_SECRET`: JWT signing secret (deliberately weak in demo)
- `SESSION_SECRET`: Express session secret (deliberately weak in demo)

### Security Configuration Notes
- Session configuration is deliberately insecure for educational purposes
- CORS is overly permissive to demonstrate security risks
- Error handling exposes sensitive information for GHAS detection
- File upload endpoints lack validation to show vulnerability patterns

## Azure Deployment Context

The Bicep template (`deploy-azure.bicep`) demonstrates secure cloud deployment patterns while maintaining the vulnerable application code for educational scanning. The deployment includes:
- App Service with proper security configurations
- Key Vault for secret management
- Application Insights for monitoring
- Auto-scaling capabilities
- Diagnostic settings

## Educational Objectives

When working with this codebase, remember:
- The primary goal is demonstrating GHAS capabilities
- Vulnerabilities are intentional and serve specific learning objectives
- Code quality issues help learners understand security scanning benefits
- The application showcases real-world security antipatterns
- Azure deployment shows contrast between secure infrastructure and vulnerable code

## Support and Troubleshooting

### Common Issues
- MongoDB connection failures are expected without proper setup
- Some tests may fail due to missing test data - this is intentional
- ESLint will report many security issues - this is the intended demonstration
- npm audit will show numerous vulnerabilities - this validates the educational setup

### GHAS Integration
- CodeQL analysis runs automatically on push/PR
- Dependency scanning alerts appear in the Security tab
- Secret scanning should detect hardcoded credentials immediately
- Push protection may block commits containing additional secrets