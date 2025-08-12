# Globomantics Secure Application Platform

![GitHub Advanced Security](https://img.shields.io/badge/GHAS-Enabled-green)
![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![Security Status](https://img.shields.io/badge/Security-Demo_Vulnerabilities-red)

A comprehensive demonstration of **GitHub Advanced Security (GHAS)** features using a deliberately vulnerable Node.js/Express web application. This repository serves as an educational platform for understanding how GHAS accelerates secure development at scale in the cloud.

## 🎯 Purpose

This repository is designed for **educational purposes** to demonstrate:
- How GitHub Advanced Security detects and prevents security vulnerabilities
- The power of automated security scanning in CI/CD pipelines
- Best practices for secure cloud application deployment
- Real-world examples of common security vulnerabilities and their detection

## ⚠️ Important Notice

**This application contains deliberately introduced security vulnerabilities for demonstration purposes.** 
- **DO NOT** deploy this application to production environments
- **DO NOT** use this code as a template for real applications
- All vulnerabilities are clearly marked with comments for educational clarity

## 🏗️ Architecture Overview

### Application Stack
- **Backend**: Node.js with Express.js framework
- **Database**: MongoDB with Mongoose ODM
- **View Engine**: EJS templating
- **Frontend**: Vanilla JavaScript with CSS3
- **Testing**: Jest with Supertest
- **Cloud Platform**: Azure App Service (deployment ready)

### Security Features Demonstrated
- **CodeQL Analysis**: Semantic code analysis for vulnerability detection
- **Dependency Scanning**: Automated vulnerable dependency detection
- **Secret Scanning**: Detection of hardcoded secrets and API keys
- **Push Protection**: Prevention of secret commits
- **Security Scorecards**: Open source security posture assessment

## 🚀 Quick Start

### Prerequisites
- Node.js 14.x or higher
- npm 6.x or higher
- Git
- GitHub CLI (optional, for GHAS setup)
- Azure CLI (optional, for deployment)

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/push-protection.git
   cd push-protection
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Access the application**
   - Open your browser to `http://localhost:3000`
   - Explore the deliberately vulnerable features

### Available npm Scripts

```bash
# Development
npm run dev          # Start development server with nodemon
npm start           # Start production server

# Testing
npm test            # Run all tests
npm run test:watch  # Run tests in watch mode

# Code Quality
npm run lint        # Run ESLint
npm run lint:fix    # Fix ESLint issues automatically

# Security
npm run security    # Run npm audit
```

## 🔒 GitHub Advanced Security Setup

### Automatic Setup (Recommended)

1. **Push repository to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit: Globomantics GHAS demo application"
   git push origin main
   ```

2. **Run the GHAS enablement script**
   ```bash
   chmod +x enable-ghas.sh
   ./enable-ghas.sh
   ```

### Manual Setup

1. **Navigate to Repository Settings**
   - Go to `Settings > Security & analysis`

2. **Enable Advanced Security Features**
   - ✅ **Dependency graph** (usually enabled by default)
   - ✅ **Dependabot alerts**
   - ✅ **Dependabot security updates**
   - ✅ **Code scanning alerts** (CodeQL)
   - ✅ **Secret scanning alerts**
   - ✅ **Push protection** (prevents secret commits)

3. **Verify GitHub Actions**
   - Check the `Actions` tab for running security workflows
   - Review the `Security` tab for detected vulnerabilities

## 🐛 Deliberately Introduced Vulnerabilities

This application contains the following types of security vulnerabilities for educational demonstration:

### 1. **Authentication & Authorization Issues**
- Hardcoded JWT secrets (`authController.js:12`)
- Weak session configuration (`index.js:45-55`)
- Missing authentication checks (`userController.js:85`)
- Password reset without verification (`authController.js:95`)

### 2. **Injection Vulnerabilities**
- SQL injection patterns (`authController.js:25`)
- NoSQL injection potential (`userController.js:35`)
- Command injection (`userController.js:75`)
- Regex injection (`productController.js:25`)

### 3. **Sensitive Data Exposure**
- API keys in source code (`authController.js:8`)
- Environment variables exposed (`index.js:85`)
- Stack traces in production (`index.js:105`)
- Password hashes in responses (`authController.js:55`)

### 4. **Cross-Site Scripting (XSS)**
- Reflected XSS (`productController.js:145`)
- Stored XSS potential (`views/index.ejs:35`)
- DOM-based XSS (`public/js/app.js:15`)

### 5. **Insecure Dependencies**
- Outdated packages with known vulnerabilities
- Vulnerable versions of Express, Mongoose, and other libraries

### 6. **Configuration Issues**
- Weak CORS policy (`index.js:35`)
- Disabled security headers (`index.js:25`)
- Permissive file upload (`productController.js:135`)

## 📊 Expected GHAS Detections

After enabling GHAS, you should see alerts for:

- **20+ CodeQL findings** across various categories
- **15+ Dependency vulnerabilities** from npm audit
- **10+ Secret scanning alerts** for hardcoded credentials
- **Security scorecard issues** for configuration problems

## ☁️ Azure Deployment

### Prerequisites for Azure Deployment
- Azure subscription
- Azure CLI installed and configured
- Resource group created

### Deploy to Azure App Service

1. **Login to Azure**
   ```bash
   az login
   ```

2. **Create resource group** (if not exists)
   ```bash
   az group create --name globomantics-rg --location "East US"
   ```

3. **Deploy using Bicep template**
   ```bash
   az deployment group create \
     --resource-group globomantics-rg \
     --template-file deploy-azure.bicep \
     --parameters @deploy-azure.parameters.json
   ```

4. **Configure application settings**
   - Update the `deploy-azure.parameters.json` with your values
   - Set up MongoDB connection string in Azure Key Vault
   - Configure JWT and session secrets

### Bicep Template Features
- **App Service Plan** with auto-scaling
- **Key Vault** for secure secret management
- **Application Insights** for monitoring
- **Log Analytics** for centralized logging
- **Diagnostic settings** for comprehensive observability

## 🔍 Security Learning Objectives

### For Developers
- **Identify common vulnerability patterns** in real code
- **Understand how GHAS detects** different types of security issues
- **Learn secure coding practices** by seeing what NOT to do
- **Experience automated security feedback** in development workflow

### For Security Teams
- **Configure enterprise security policies** using GHAS
- **Understand security scanning capabilities** and limitations
- **Learn to interpret security reports** and prioritize fixes
- **Implement security gates** in CI/CD pipelines

### For DevOps Engineers
- **Integrate security scanning** into GitHub Actions workflows
- **Automate vulnerability management** processes
- **Configure security notifications** and alerts
- **Implement security-first deployment** patterns

## 📚 Educational Resources

### Documentation
- [GitHub Advanced Security](https://docs.github.com/en/github/getting-started-with-github/about-github-advanced-security)
- [CodeQL Documentation](https://codeql.github.com/docs/)
- [Dependabot Documentation](https://docs.github.com/en/code-security/supply-chain-security)
- [Secret Scanning](https://docs.github.com/en/code-security/secret-scanning)

### Best Practices
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Checklist](https://blog.risingstack.com/node-js-security-checklist/)
- [Express.js Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)

## 🤝 Contributing

This is an educational repository. If you'd like to contribute:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/new-vulnerability`
3. **Add educational value**: Include clear comments explaining the security issue
4. **Submit a pull request**: Describe the learning objective

### Guidelines for Contributions
- All vulnerabilities must be clearly documented
- Include references to OWASP or CWE classifications
- Ensure GHAS can detect the introduced vulnerability
- Update documentation with new learning objectives

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚡ Support

For questions about this educational demo:
- Create an issue in this repository
- Reference the specific vulnerability or GHAS feature
- Include steps to reproduce any issues

---

**Remember**: This application is designed for learning about security vulnerabilities. Never use this code pattern in production applications. Always follow security best practices and regularly update dependencies in real-world projects.

![Globomantics Logo](https://via.placeholder.com/200x50/2c3e50/ffffff?text=Globomantics)
