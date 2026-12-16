import express from 'express';
import multer from 'multer';
import { protect } from '../middlewares/auth.middleware.js';
import { addSkill, getSkill, mySkill, deleteSkill } from '../controllers/skill.controller.js';

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '_'));
    }
});

const upload = multer({ storage });
const skillRouter = express.Router();

skillRouter.post('/', protect, upload.single('certificate'), addSkill);
skillRouter.get('/', getSkill);
skillRouter.get('/my', protect, mySkill);
skillRouter.delete('/:id', protect, deleteSkill);

export default skillRouter;
