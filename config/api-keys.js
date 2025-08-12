// API Keys Configuration for Globomantics Application
// SECURITY WARNING: This file contains hardcoded secrets for GHAS demonstration

module.exports = {
    // VULNERABILITY: Hardcoded AWS credentials (intentional for secret scanning demo)
    aws: {
        accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
        secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
        region: 'us-west-2'
    },
    
    // VULNERABILITY: Hardcoded GitHub token (intentional for secret scanning demo)
    github: {
        token: 'ghp_1234567890abcdefghijklmnopqrstuvwxyz123',
        webhook_secret: 'mysecretwebhookpassword123'
    },
    
    // VULNERABILITY: Hardcoded API keys (intentional for secret scanning demo)
    external_apis: {
        stripe_key: 'sk_test_4eC39HqLyjWDarjtT1zdp7dc',
        sendgrid_key: 'SG.1234567890abcdefghijklmnopqrstuvwxyz.1234567890abcdefghijklmnopqrstuvwxyz',
        twilio_sid: 'ACabcdefghijklmnopqrstuvwxyz123456',
        twilio_token: 'abcdefghijklmnopqrstuvwxyz123456'
    },
    
    // VULNERABILITY: Database credentials (intentional for secret scanning demo)
    database: {
        mongodb_uri: 'mongodb+srv://admin:SuperSecret123@cluster0.mongodb.net/globomantics',
        mysql_password: 'P@ssw0rd123!',
        redis_password: 'redis_secret_2024'
    },
    
    // VULNERABILITY: JWT secrets (intentional for secret scanning demo)
    jwt: {
        secret: 'jwt-super-secret-key-that-should-not-be-hardcoded',
        refresh_secret: 'refresh-token-secret-key-123'
    },
    
    // VULNERABILITY: Encryption keys (intentional for secret scanning demo)
    encryption: {
        aes_key: 'abcdefghijklmnopqrstuvwxyz123456',
        rsa_private: `-----BEGIN RSA PRIVATE KEY-----
MIIEpAIBAAKCAQEA7YQnm7M4VQ7+K8Ex2L5fNg2NjyYHjZR6s+xMX8V5JQmW...
(truncated for demo purposes)
-----END RSA PRIVATE KEY-----`
    }
};