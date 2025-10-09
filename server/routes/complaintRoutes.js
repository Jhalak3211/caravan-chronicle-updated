// server/routes/complaintRoutes.js

import express from 'express';
import multer from 'multer';
import storage from '../Configs/cloudinary.js';
import { protect, authorizeRoles } from '../middlewares/auth.js';
import { submitComplaint } from '../controllers/complaintController.js';

const router = express.Router();
const upload = multer({ storage });

// @route   POST /api/complaints
// @desc    Submit a new complaint (with optional photo upload)
// @access  Private
router.post('/', protect, upload.single('photo'), submitComplaint);

export default router;

