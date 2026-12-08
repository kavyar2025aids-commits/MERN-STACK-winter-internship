import express from 'express';

const router = express.Router();

let colleges = [];

router.get('/', (req, res) => {
    res.status(200).json(colleges);
});

router.post('/', (req, res) => {
    const { name, location } = req.body;
    if (!name || !location) {
        return res.status(400).json({ message: "Name and location are required" });
    }
    const newCollege = { id: colleges.length + 1, name, location };
    colleges.push(newCollege);
    res.status(201).json(newCollege);
});

export const resetColleges = () => {
    colleges = [];
};

export default router;