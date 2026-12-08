import request from 'supertest';
import app from '../server.js';
import { resetColleges } from '../routes/collegeRoutes.js';

beforeEach(() => {
    resetColleges();
});

describe('College API Endpoints', () => {
    it('should create a new college', async () => {
        const res = await request(app)
            .post('/api/colleges')
            .send({
                name: "IIT Bombay",
                location: "Mumbai"
            });
        expect(res.statusCode).toEqual(201);
        expect(res.body.name).toBe("IIT Bombay");
    });

    it('should get all colleges', async () => {
        await request(app).post('/api/colleges').send({
            name: "NIT Trichy",
            location: "Trichy"
        });
        const res = await request(app).get('/api/colleges');
        expect(res.statusCode).toEqual(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].name).toBe("NIT Trichy");
    });
});