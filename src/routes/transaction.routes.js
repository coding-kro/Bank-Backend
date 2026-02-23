import express from 'express';
export const router = express.Router();

import { authMiddleware } from '../middleware/auth.middleware.js';

import { createTransaction } from '../controllers/transaction.controller.js';

/**
 * - POST /api/transactions/
 * - Create a new transaction
 */
router.post('/', authMiddleware, createTransaction);
