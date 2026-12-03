import User from '../models/userModel.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Helper function to generate JWT and set it in a cookie
const sendToken = (user, statusCode, res) => {
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
        expiresIn: '1d', // Token expires in 1 day
    });

    // Cookie options
    const options = {
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day
        httpOnly: true, // Prevents XSS attacks (JavaScript cannot read the cookie)
        secure: process.env.NODE_ENV === 'production', // Only send over HTTPS in production
        sameSite: 'strict'
    };

    // Remove password from the response object
    user.password = undefined;

    res.status(statusCode).cookie('jwt', token, options).json({
        success: true,
        user,
    });
};

// @desc    Register a new user
export const registerUser = async (req, res) => {
    try {
        const { name, email, password, age, role } = req.body;

        if (!password) return res.status(400).json({ message: "Password is required" });

        // Check if user exists
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "User already exists" });

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        user = await User.create({
            name,
            email,
            password: hashedPassword,
            age,
            role: role || 'student'
        });

        sendToken(user, 201, res);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Login user
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Please provide email and password" });
        }

        // Find user and explicitly select the password field
        const user = await User.findOne({ email }).select('+password');
        
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        sendToken(user, 200, res);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Logout user (Clear cookie)
export const logoutUser = (req, res) => {
    res.cookie('jwt', 'none', {
        expires: new Date(Date.now() + 10 * 1000), // Expires in 10 seconds
        httpOnly: true,
    });

    res.status(200).json({ success: true, message: "Logged out successfully" });
};