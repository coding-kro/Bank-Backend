import express from 'express';
import cookieParser from 'cookie-parser';

export const app = express();

app.use(express.json());
app.use(cookieParser());

/**
 * - Routes (import)require
 */

import { router as authRoutes } from './routes/auth.routes.js';
import { router as accountRoutes } from './routes/account.routes.js';

/**
 * - Use Routes
 */
app.use('/api/auth', authRoutes);
app.use('/api/accounts', accountRoutes);
