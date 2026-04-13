const express = require('express');
const router = express.Router();

const {
  login,
  getMe,
  updateProfile,
  updatePassword,
  logout,
  createUser
} = require('../controllers/auth.controller');

const { protect, adminOnly } = require('../middleware/auth');
const { loginValidator, registerValidator } = require('../middleware/validators');

// Public routes
router.post('/login', loginValidator, login);

// Protected routes
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.put('/password', protect, updatePassword);
router.post('/logout', protect, logout);

// Admin only routes
router.post('/create-user', protect, adminOnly, registerValidator, createUser);

module.exports = router;
