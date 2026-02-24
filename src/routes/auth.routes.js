import express from 'express';
import {
  userRegisterController,
  userLoginController,
  userLogoutController
} from '../controllers/auth.controller.js';

export const router = express.Router();

/* POST /api/auth/register */
router.post('/register', userRegisterController);

/* POST /api/auth/login */
router.post('/login', userLoginController);


/**
 * POST /api/auth/logout
 */
router.post('/logout',userLogoutController)