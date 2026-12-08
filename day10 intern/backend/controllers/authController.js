import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { registerSchema, loginSchema } from '../utils/validators.js';

const generateToken = (res, userId) => {
    const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.cookie('jwt', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    });
};

export const registerUser = async (req, res) => {
    try {
        const validatedData = registerSchema.parse(req.body);
        const userExists = await User.findOne({ email: validatedData.email });
        if (userExists) return res.status(400).json({ message: "User already exists" });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(validatedData.password, salt);

        const user = await User.create({
            ...validatedData,
            password: hashedPassword
        });

        generateToken(res, user._id);
        res.status(201).json({ _id: user._id, name: user.name, email: user.email, role: user.role });
    } catch (error) {
        if (error.name === 'ZodError') return res.status(400).json({ message: error.errors[0].message });
        res.status(500).json({ message: error.message });
    }
};

export const loginUser = async (req, res) => {
    try {
        const validatedData = loginSchema.parse(req.body);
        const user = await User.findOne({ email: validatedData.email });

        if (user && (await bcrypt.compare(validatedData.password, user.password))) {
            generateToken(res, user._id);
            res.json({ _id: user._id, name: user.name, email: user.email, role: user.role });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }
    } catch (error) {
        res.status(400).json({ message: error.errors ? error.errors[0].message : error.message });
    }
};

export const logoutUser = (req, res) => {
    res.cookie('jwt', '', { httpOnly: true, expires: new Date(0) });
    res.status(200).json({ message: "Logged out successfully" });
};

export const getMe = async (req, res) => {
    res.status(200).json(req.user);
};