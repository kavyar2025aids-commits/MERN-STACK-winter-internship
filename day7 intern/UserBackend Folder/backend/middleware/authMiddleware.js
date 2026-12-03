import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

// 1. Verify if the user is logged in
export const protect = async (req, res, next) => {
    try {
        let token;
        
        // Read the token from the cookie
        if (req.cookies && req.cookies.jwt) {
            token = req.cookies.jwt;
        }

        if (!token) {
            return res.status(401).json({ message: "Not authorized, no token" });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Get user from the token and attach to req.user
        req.user = await User.findById(decoded.id);
        next();
    } catch (error) {
        res.status(401).json({ message: "Not authorized, token failed" });
    }
};

// 2. Verify if the user is an Admin
export const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ message: "Only admin can perform this action" });
    }
};