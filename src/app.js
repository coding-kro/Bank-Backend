import express from 'express';
import cookieParser from 'cookie-parser';

import { router as authRoutes } from './routes/auth.routes.js';

export const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
