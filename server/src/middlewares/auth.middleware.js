import jwt from 'jsonwebtoken';
import { UserModel } from '../models/User.model.js';

export const protect = async (req, res, next) => {
    let token = req.headers.authorization;
    if (!token || !token.startsWith('Bearer')) {
        return res.status(401).json({ message: 'Invalid Token' });
    }
    try {
        token = token.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id;
        req.userRole = decoded.role || 'user';
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid Token' });
    }
};

export const adminOnly = async (req, res, next) => {
    try {
        const user = await UserModel.findById(req.userId);
        if (!user || user.role !== 'admin') {
            return res.status(403).json({ message: 'Admin access required' });
        }
        next();
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};
