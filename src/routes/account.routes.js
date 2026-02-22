import express from 'express';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { createAccountController } from '../controllers/account.controller.js';

export const router = express.Router();

/**
 * - POST /api/accounts
 * - Create a new account
 * - Protected Route
 */

router.post('/', authMiddleware, createAccountController);
