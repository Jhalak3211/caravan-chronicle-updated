// server/routes/complaintRoutes.js

import express from 'express';
import multer from 'multer';
import storage from '../Configs/cloudinary.js'; // Import the Cloudinary storage
import Complaint from '../models/Complaint.js'; // Import the Complaint Model
import authMiddleware from '../middlewares/auth.js'; // Import protection middleware

const router = express.Router();

// 1. Configure multer to use the Cloudinary storage engine
const upload = multer({ storage });

// @route   POST /api/complaints
// @desc    Submit a new complaint with photo upload
// @access  Private (Requires JWT)
router.post(
    '/', 
    authMiddleware, // 1. SECURITY: Check if user is logged in
    upload.single('photo'), // 2. FILE UPLOAD: Handle the file (key name: 'photo')
    async (req, res) => {
        try {
            // req.body contains form fields, req.file contains uploaded file info
            const { title, description, latitude, longitude } = req.body;
            
            // Get the public URL of the uploaded image (or null if none)
            const photo_url = req.file ? req.file.path : null;

            const newComplaint = new Complaint({
                submitted_by: req.user.id, // ID comes from JWT
                title,
                description,
                location: { latitude: parseFloat(latitude), longitude: parseFloat(longitude) },
                photo_url,
                status: 'OPEN' // Default status
            });

            await newComplaint.save();
            res.status(201).json({ msg: 'Complaint submitted successfully', complaint: newComplaint });

        } catch (error) {
            console.error(error.message);
            res.status(500).send('Server Error during submission');
        }
    }
);

export default router;