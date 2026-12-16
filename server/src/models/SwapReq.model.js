import mongoose from "mongoose";

const SwapSchema = new mongoose.Schema({
    fromUser: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    toUser: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    wantedSkill: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Skill',
        required: true
    },
    credits: {
        type: Number,
        default: 2
    },
    meetingNote: {
        type: String,
        default: ''
    },
    rating: {
        type: Number,
        default: 0
    },
    status: {
        type: String,
        enum: ['Pending', 'Accepted', 'Rejected', 'Completed'],
        default: 'Pending'
    }
}, { timestamps: true });

export const SwapModel = mongoose.model('Swap', SwapSchema);
