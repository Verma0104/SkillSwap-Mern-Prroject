import { SkillModel } from "../models/Skill.model.js";
import { UserModel } from "../models/User.model.js";

export const addSkill = async (req, res) => {
    try {
        const { title, description, credits, category, level } = req.body;
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload a certificate or proof file' });
        }
        const skill = await SkillModel.create({
            title,
            category: category || 'Web Development',
            description,
            credits: Number(credits) || 2,
            level: level || 'Intermediate',
            certificate: req.file.filename,
            user: req.userId
        });
        res.json({ skill, message: 'Skill added with certificate!' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getSkill = async (req, res) => {
    try {
        const filter = {};
        if (req.query.search) {
            filter.title = { $regex: req.query.search, $options: 'i' };
        }
        if (req.query.category && req.query.category !== 'All') {
            filter.category = req.query.category;
        }
        const skills = await SkillModel.find(filter)
            .populate('user', 'name email bio credits')
            .sort({ createdAt: -1 });
        res.json({ skills });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const mySkill = async (req, res) => {
    try {
        const skills = await SkillModel.find({ user: req.userId }).sort({ createdAt: -1 });
        res.json({ skills });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteSkill = async (req, res) => {
    try {
        const user = await UserModel.findById(req.userId);
        if (user && user.role === 'admin') {
            await SkillModel.findByIdAndDelete(req.params.id);
        } else {
            await SkillModel.findOneAndDelete({ _id: req.params.id, user: req.userId });
        }
        res.json({ message: 'Skill deleted successfully!' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
