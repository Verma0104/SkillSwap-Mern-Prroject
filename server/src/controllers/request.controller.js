import { SwapModel } from "../models/SwapReq.model.js";
import { SkillModel } from "../models/Skill.model.js";
import { UserModel } from "../models/User.model.js";

export const createRequest = async (req, res) => {
    try {
        const { toUser, wantedSkill } = req.body;
        if (String(toUser) === String(req.userId)) {
            return res.status(400).json({ message: 'You cannot request your own skill!' });
        }

        const skill = await SkillModel.findById(wantedSkill);
        const student = await UserModel.findById(req.userId);

        if (!skill || !student) {
            return res.status(404).json({ message: 'Skill or user not found' });
        }

        if (student.credits < skill.credits) {
            return res.status(400).json({ message: `Not enough credits! You need ${skill.credits} credits.` });
        }

        const existing = await SwapModel.findOne({
            fromUser: req.userId,
            wantedSkill,
            status: { $in: ['Pending', 'Accepted'] }
        });
        if (existing) {
            return res.status(400).json({ message: 'You already have an active request for this skill!' });
        }

        const request = await SwapModel.create({
            fromUser: req.userId,
            toUser,
            wantedSkill,
            credits: skill.credits
        });

        res.json({ message: 'Session request sent successfully!', request });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getRequest = async (req, res) => {
    try {
        const requests = await SwapModel.find({
            $or: [{ fromUser: req.userId }, { toUser: req.userId }]
        })
            .populate('fromUser toUser wantedSkill')
            .sort({ createdAt: -1 });
        res.json({ requests });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateRequest = async (req, res) => {
    try {
        const { status, meetingNote, rating } = req.body;
        const swap = await SwapModel.findById(req.params.id);
        if (!swap) {
            return res.status(404).json({ message: 'Request not found' });
        }

        if (status === 'Accepted' || status === 'Rejected') {
            if (String(swap.toUser) !== String(req.userId)) {
                return res.status(403).json({ message: 'Only the mentor can accept or reject' });
            }
            swap.status = status;
            if (meetingNote) swap.meetingNote = meetingNote;
            await swap.save();
            return res.json({ message: `Request ${status}`, request: swap });
        }

        if (status === 'Completed') {
            if (String(swap.fromUser) !== String(req.userId)) {
                return res.status(403).json({ message: 'Only the learner can mark as completed' });
            }
            if (swap.status === 'Completed') {
                return res.status(400).json({ message: 'Session already completed' });
            }

            await UserModel.findByIdAndUpdate(swap.fromUser, { $inc: { credits: -swap.credits } });
            await UserModel.findByIdAndUpdate(swap.toUser, { $inc: { credits: swap.credits } });

            const givenRating = Number(rating) || 5;
            await SkillModel.findByIdAndUpdate(swap.wantedSkill, {
                $inc: { ratingSum: givenRating, ratingCount: 1 }
            });

            swap.status = 'Completed';
            swap.rating = givenRating;
            await swap.save();

            return res.json({ message: 'Session completed and credits transferred!', request: swap });
        }

        res.status(400).json({ message: 'Invalid status update' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
