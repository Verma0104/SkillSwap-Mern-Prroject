import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DB } from './config/db.js';
import router from './routes/auth.routes.js';
import skillRouter from './routes/skill.routes.js';
import reqRouter from './routes/request.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadsPath = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsPath)) {
    fs.mkdirSync(uploadsPath, { recursive: true });
}

const app = express();
DB();
app.use(express.json());
app.use(cors());
app.use('/uploads', express.static(uploadsPath));

app.use('/api/auth', router);
app.use('/api/skills', skillRouter);
app.use('/api/requests', reqRouter);

app.get('/', (req, res) => {
    res.send('SkillSwap API is running!');
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server started on http://localhost:${port}`));
