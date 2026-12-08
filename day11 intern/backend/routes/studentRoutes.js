import express from 'express';

const router = express.Router();

let students = [];

router.get('/', (req, res) => {
    res.status(200).json(students);
});

router.post('/', (req, res) => {
    const { name, email, age } = req.body;
    if (!name || !email) {
        return res.status(400).json({ message: "Name and email are required" });
    }
    const newStudent = { id: students.length + 1, name, email, age };
    students.push(newStudent);
    res.status(201).json(newStudent);
});

export const resetStudents = () => {
    students = [];
};

export default router;