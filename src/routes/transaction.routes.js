import express from 'express';
export const router = express.Router();

import {
  authMiddleware,
  authSystemUserMiddleware,
} from '../middleware/auth.middleware.js';

import {
  createTransaction,
  createInitialFundsTransaction,
} from '../controllers/transaction.controller.js';

/**
 * - POST /api/transactions/
 * - Create a new transaction
 */
router.post('/', authMiddleware, createTransaction);

/**
 * - POST /api/transactions/system/initial-funds
 * - Create initial funds transaction from system user
 */

router.post(
  '/system/initial-funds',
  authSystemUserMiddleware,
  createInitialFundsTransaction,
);
