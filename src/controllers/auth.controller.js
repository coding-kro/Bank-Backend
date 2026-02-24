import { userModel } from '../models/user.model.js';
import jwt from 'jsonwebtoken';
import { sendRegistrationEmail } from '../services/email.service.js';
import { tokenBlacklistModel } from '../models/blackList.model.js';

/**
 * - user register controller
 * - POST /api/auth/register
 */

export async function userRegisterController(req, res) {
  const { email, password, name } = req.body;

  const isExists = await userModel.findOne({
    email: email,
  });

  if (isExists) {
    return res.status(422).json({
      message: 'User already exists with email',
      status: 'failed',
    });
  }

  const user = await userModel.create({
    email,
    password,
    name,
  });

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: '3d',
  });

  res.cookie('jwt_token', token);

  res.status(201).json({
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
    },
    token,
  });

  await sendRegistrationEmail(user.email, user.name);
}

/**
 * - user login controller
 * - POST /api/auth/login
 */

export async function userLoginController(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email }).select('+password');

  if (!user) {
    res.status(401).json({
      message: 'Email or Password is invalid',
    });
  }

  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) {
    res.status(401).json({
      message: 'Email or Password is invalid',
    });
  }

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: '3d',
  });

  res.cookie('jwt_token', token);

  res.status(200).json({
    message: 'User login succesfully',
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
    },
    token,
  });
}

/**
 * - User Loguot controller
 * - POST /api/auth/logout
 */

export async function userLogoutController(req, res) {
  const token =
    req.cookies.jwt_token || req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(200).json({
      message: 'User logged out successfully',
    });
  }

  res.cookie('token', '');
  await tokenBlacklistModel.create({
    token: token,
  });

  res.clearCookie('jwt_token');

  res.status(200).json({ message: 'User logged out successfully' });
}
