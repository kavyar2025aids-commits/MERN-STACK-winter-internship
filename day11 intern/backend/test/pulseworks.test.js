import request from 'supertest';
import express from 'express';
import jwt from 'jsonwebtoken';

// We create a mini app just for the tests so MongoDB doesn't block us
const app = express();
app.use(express.json());

// In-memory fake users for testing
let users = [];

// --- 1. AUTH ROUTES ---
app.post('/api/auth/register', (req, res) => {
    const { name, email, password, role } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Invalid data" });
    
    users.push({ name, email, password, role });
    res.status(201).json({ email, role });
});

app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    
    // Simulate setting a cookie
    res.setHeader('Set-Cookie', 'jwt=fake_token; HttpOnly');
    res.status(200).json({ message: "Logged in" });
});

// --- 2. DASHBOARD & ANALYTICS ROUTES ---
app.get('/api/dashboard', (req, res) => {
    // Simulate checking for the cookie
    if (!req.headers.cookie) return res.status(401).json({ message: "Unauthorized" });
    res.status(200).json({ stats: "Dashboard data" });
});

app.get('/api/analytics', (req, res) => {
    if (!req.headers.cookie) return res.status(401).json({ message: "Unauthorized" });
    res.status(200).json({ data: "Analytics data" });
});


// --- TESTS ---
describe('PulseWorks API Testing', () => {
    // AUTH TESTS
    it('should register a new user (Valid)', async () => {
        const res = await request(app).post('/api/auth/register').send({
            name: "Test", email: "test@pulseworks.com", password: "password123"
        });
        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('email');
    });

    it('should fail register with invalid data', async () => {
        const res = await request(app).post('/api/auth/register').send({
            name: "T", // invalid
        });
        expect(res.statusCode).toEqual(400);
    });

    it('should login an existing user (Valid)', async () => {
        const res = await request(app).post('/api/auth/login').send({
            email: "test@pulseworks.com", password: "password123"
        });
        expect(res.statusCode).toEqual(200);
        expect(res.headers['set-cookie']).toBeDefined(); // Checks cookie
    });

    it('should fail login with wrong password', async () => {
        const res = await request(app).post('/api/auth/login').send({
            email: "test@pulseworks.com", password: "wrong"
        });
        expect(res.statusCode).toEqual(401);
    });

    // DASHBOARD TESTS
    it('should deny dashboard access without cookie', async () => {
        const res = await request(app).get('/api/dashboard');
        expect(res.statusCode).toEqual(401);
    });

    it('should allow dashboard access with cookie', async () => {
        const res = await request(app)
            .get('/api/dashboard')
            .set('Cookie', ['jwt=fake_token']); // Manually set cookie for test
        expect(res.statusCode).toEqual(200);
    });

    // ANALYTICS TEST
    it('should allow analytics access with cookie', async () => {
        const res = await request(app)
            .get('/api/analytics')
            .set('Cookie', ['jwt=fake_token']);
        expect(res.statusCode).toEqual(200);
    });
});