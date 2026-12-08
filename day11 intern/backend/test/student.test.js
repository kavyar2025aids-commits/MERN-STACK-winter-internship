import request from 'supertest';
import app from '../server.js';
import { resetStudents } from '../routes/studentRoutes.js';

beforeEach(() => {
    resetStudents();
});

describe('Students API Testing', () => {
    it('Get all students', async () => {
        const response = await request(app).get("/api/students");
        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual([]);
    });

    it('Create a new student', async () => {
        const studentData = {
            name: "Merlin",
            email: "merlin@gmail.com",
            age: 20
        };
        const response = await request(app).post("/api/students").send(studentData);
        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty("name", "Merlin");
    });
});