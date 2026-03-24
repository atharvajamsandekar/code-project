import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import apiRoutes from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', apiRoutes);
app.get('/health', (req, res) => res.json({ status: 'ok', service: 'UrbanTrack API' }));
app.use(errorHandler);

export default app;
