import express from 'express';
export const router = express.Router();

import { authMiddleware } from '../middleware/auth.middleware.js';

/**
 * - POST /api/transactions/
 * - Create a new transaction
 */
router.post('/', authMiddleware);
