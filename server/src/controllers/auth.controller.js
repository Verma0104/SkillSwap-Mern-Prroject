import { UserModel } from "../models/User.model.js";
import { SkillModel } from "../models/Skill.model.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
    const { name, email, password, bio } = req.body;
    try {
        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists with this email' });
        }
        const hashed = await bcrypt.hash(password, 10);
        const role = email.toLowerCase() === 'admin@skillswap.com' ? 'admin' : 'user';
        const user = await UserModel.create({
            name,
            email,
            password: hashed,
            bio: bio || '',
            role,
            credits: 10
        });
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
        return res.json({
            user: {
                _id: user._id,
                id: user._id,
                name: user.name,
                email: user.email,
                bio: user.bio,
                role: user.role,
                credits: user.credits
            },
            token
        });
    } catch (error) {
        return res.status(500).json({ message: 'Registration failed', error: error.message });
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(400).json({ message: 'Invalid password' });
        }
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
        return res.json({
            user: {
                _id: user._id,
                id: user._id,
                name: user.name,
                email: user.email,
                bio: user.bio,
                role: user.role,
                credits: user.credits
            },
            token
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

export const getProfile = async (req, res) => {
    try {
        const user = await UserModel.findById(req.userId).select('-password');
        res.json({ user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateProfile = async (req, res) => {
    try {
        const { name, bio } = req.body;
        const user = await UserModel.findByIdAndUpdate(
            req.userId,
            { name, bio },
            { new: true }
        ).select('-password');
        res.json({ user, message: 'Profile updated successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllUsers = async (req, res) => {
    try {
        const users = await UserModel.find().select('-password').sort({ createdAt: -1 });
        res.json({ users });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteUser = async (req, res) => {
    try {
        await UserModel.findByIdAndDelete(req.params.id);
        await SkillModel.deleteMany({ user: req.params.id });
        res.json({ message: 'User removed successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
