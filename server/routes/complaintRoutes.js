// server/routes/complaintRoutes.js

// server/routes/complaintRoutes.js

import express from 'express';
import multer from 'multer';
import storage from '../Configs/cloudinary.js'; // Imports the storage configuration
import Complaint from '../models/Complaint.js'; // Imports the Complaint Model
import authMiddleware from '../middlewares/auth.js'; // Imports protection middleware

const router = express.Router();

// 1. Configure multer to use the Cloudinary storage engine
const upload = multer({ storage });

// @route   POST /api/complaints
// @desc    Submit a new complaint with photo upload
// @access  Private (Requires valid JWT)
router.post(
    '/', 
    authMiddleware, // 1. SECURITY: Check if user is logged in
    upload.single('photo'), // 2. FILE UPLOAD: Handle the file (key name: 'photo')
    async (req, res) => {
        try {
            // Data comes from req.body (form fields) and req.file (photo)
            const { title, description, latitude, longitude } = req.body;
            
            // Get the photo URL from Cloudinary (req.file.path) or null if no file was uploaded
            const photo_url = req.file ? req.file.path : null;

            const newComplaint = new Complaint({
                submitted_by: req.user.id, // ID comes directly from the JWT
                title,
                description,
                location: { latitude: parseFloat(latitude), longitude: parseFloat(longitude) },
                photo_url,
                status: 'OPEN' 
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