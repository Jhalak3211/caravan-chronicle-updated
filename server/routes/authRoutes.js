import express from 'express';
import { registerUser, loginUser } from '../controllers/authController.js';
import { protect, authorizeRoles } from '../middlewares/auth.js';

const router = express.Router();

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected routes
router.get('/profile', protect, (req, res) => res.json({ msg: `Welcome ${req.user.id} - role: ${req.user.role}` }));
router.get('/staff-dashboard', protect, authorizeRoles('staff', 'admin'), (req, res) => res.json({ msg: 'Staff Dashboard' }));
router.get('/admin-dashboard', protect, authorizeRoles('admin'), (req, res) => res.json({ msg: 'Admin Dashboard' }));

export default router;

