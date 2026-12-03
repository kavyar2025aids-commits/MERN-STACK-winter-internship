import express from 'express';
import User from '../models/Usermodel.js';
import checkRole from '../middleware/checkRole.js'; // Import the middleware


const router = express.Router();

// CREATE USER
router.post('/register', async (req, res) => {
    try {
        const user = await User.create(req.body);

        res.status(201).json({
            message: 'User registered successfully',
            user
        });
    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// GET ALL USERS
router.get('/users', async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

// GET USER BY ID
router.get('/users/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json(user);
    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});
router.delete('/:id', checkRole, async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "User deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;

