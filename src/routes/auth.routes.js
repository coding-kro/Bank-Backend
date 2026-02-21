import express from 'express';
import { userRegisterController } from '../controllers/auth.controller.js';

export const router = express.Router();

/* POST /api/auth/register */
router.post('/register', userRegisterController);
