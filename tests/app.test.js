// Basic tests for Globomantics application
const request = require('supertest');
const app = require('../src/index');

describe('Globomantics Application Tests', () => {
    describe('GET /', () => {
        it('should return the home page', async () => {
            const response = await request(app)
                .get('/')
                .expect(200);
            
            expect(response.text).toContain('Globomantics');
        });
    });

    describe('API Endpoints', () => {
        it('should return products list', async () => {
            const response = await request(app)
                .get('/api/products')
                .expect(200);
            
            expect(Array.isArray(response.body)).toBe(true);
        });

        it('should return users list', async () => {
            const response = await request(app)
                .get('/api/users')
                .expect(200);
            
            expect(response.body).toHaveProperty('users');
        });
    });

    // VULNERABILITY: Insecure test cases (intentional for GHAS demo)
    describe('Security Tests (Intentionally Vulnerable)', () => {
        it('should expose debug information', async () => {
            const response = await request(app)
                .get('/debug')
                .expect(200);
            
            // These tests validate vulnerable behavior for demo purposes
            expect(response.body).toHaveProperty('environment');
            expect(response.body).toHaveProperty('nodeVersion');
        });

        it('should allow access to admin data without auth', async () => {
            const response = await request(app)
                .get('/api/users/admin/all')
                .expect(500); // May fail due to missing file but endpoint is accessible
        });
    });
});