import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

export const authenticateUser = async (req, res, next) => {
    const token = req.cookies.token || req.headers.authentication.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Access denied. No token provided.'
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        const isExpired = decoded.exp * 1000 < Date.now();

        if (!user || isExpired) {
            res.status(400).json({
                success: false,
                message: "User not found. Invalid token"
            });
        }

        console.log(user);
        req.user = user;
        next();
    } catch (error) {
        console.error('Invalid token:', error);
        res.status(401).json({
            success: false,
            message: 'Invalid token.'
        });
    }
};

export const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied. Insufficient privileges.'
            });
        }
        next();
    };
};
