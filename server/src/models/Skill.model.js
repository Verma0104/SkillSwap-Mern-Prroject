import mongoose from "mongoose";

const SkillSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true
    },
    category: {
        type: String,
        default: 'Web Development'
    },
    description: {
        type: String
    },
    level: {
        type: String,
        enum: ['Beginner', 'Intermediate', 'Expert'],
        default: 'Intermediate'
    },
    credits: {
        type: Number,
        default: 2
    },
    certificate: {
        type: String,
        required: true
    },
    ratingSum: {
        type: Number,
        default: 0
    },
    ratingCount: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

export const SkillModel = mongoose.model('Skill', SkillSchema);
