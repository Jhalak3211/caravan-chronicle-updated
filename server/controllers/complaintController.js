// server/controllers/complaintController.js

import Complaint from '../models/Complaint.js';

// @desc   Handle complaint submission with optional photo
export const submitComplaint = async (req, res) => {
  try {
    const { title, description, latitude, longitude } = req.body;

    // Optional photo from Cloudinary upload
    const photo_url = req.file ? req.file.path : null;

    const newComplaint = new Complaint({
      submitted_by: req.user.id,
      title,
      description,
      location: {
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
      },
      photo_url,
      status: 'OPEN',
    });

    await newComplaint.save();

    res.status(201).json({
      msg: 'Complaint submitted successfully',
      complaint: newComplaint,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error during submission');
  }
};
