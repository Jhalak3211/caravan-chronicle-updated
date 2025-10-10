// server/controllers/complaintController.js

import Complaint from '../models/Complaint.js';

/**
 * Submit Complaint — Citizen creates a new complaint
 * Handles: text fields + optional photo + location
 */
export const submitComplaint = async (req, res) => {
  try {
    // Ensure user info exists
    if (!req.user || !req.user.id) {
      return res.status(401).json({ success: false, message: 'User not authenticated' });
    }

    // Role check: only citizen/user can submit
    if (req.user.role !== 'citizen' && req.user.role !== 'user') {
      return res.status(403).json({ success: false, message: 'Only citizens can submit complaints' });
    }

    // Extract fields safely
    const {
      title = '',
      description = '',
      category = 'Other',
      priority = 'Low',
      latitude,
      longitude,
      address = '',
    } = req.body;

    // Validate required fields
    if (!title.trim() || !description.trim()) {
      return res.status(400).json({ success: false, message: 'Title and description are required' });
    }

    // Optional photo
    const photo_url = req.file ? req.file.path : '';

    // Build complaint object
    const complaintData = {
      submitted_by: req.user.id,
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      photo_url,
      location: {
        latitude: latitude ? Number(latitude) : undefined,
        longitude: longitude ? Number(longitude) : undefined,
        address: address.trim(),
      },
    };

    // Save to database
    const complaint = await Complaint.create(complaintData);

    // Respond with created complaint
    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully',
      complaint,
    });

  } catch (error) {
    console.error('Error submitting complaint:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

/**
 * Get Complaints — returns complaints based on role
 */
export const getComplaints = async (req, res) => {
  try {
    let filter = {};

    // Role-based filtering
    if (req.user.role === 'citizen') filter.submitted_by = req.user.id;
    if (req.user.role === 'staff') filter.assigned_to = req.user.id;
    // Admin can see all complaints, so no filter

    const complaints = await Complaint.find(filter)
      .populate('submitted_by', 'username email') // adjust to your User model
      .populate('assigned_to', 'username email')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, complaints });
  } catch (error) {
    console.error('Error fetching complaints:', error.stack);
    res.status(500).json({ success: false, message: 'Error fetching complaints', error: error.message });
  }
};

/**
 * Assign Complaint — admin assigns a complaint to staff
 */
export const assignComplaint = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { complaintId, staffId } = req.body;

    const complaint = await Complaint.findByIdAndUpdate(
      complaintId,
      { assigned_to: staffId, status: 'ASSIGNED', updated_at: Date.now() },
      { new: true }
    )
      .populate('assigned_to', 'username email')
      .populate('submitted_by', 'username email');

    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    res.status(200).json({ success: true, message: 'Complaint assigned successfully', complaint });
  } catch (error) {
    console.error('Error assigning complaint:', error.stack);
    res.status(500).json({ success: false, message: 'Error assigning complaint', error: error.message });
  }
};

/**
 * Update Complaint Status — staff/admin update status
 */
export const updateComplaintStatus = async (req, res) => {
  try {
    const { complaintId, status, remarks } = req.body;
    const validStatuses = ['OPEN', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const complaint = await Complaint.findById(complaintId);
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    // Staff cannot reassign
    if (req.user.role === 'staff' && status === 'ASSIGNED') {
      return res.status(400).json({ message: 'Staff cannot reassign complaint' });
    }

    complaint.status = status;
    complaint.remarks = remarks || complaint.remarks;
    complaint.updated_at = Date.now();
    await complaint.save();

    res.status(200).json({ success: true, message: 'Status updated successfully', complaint });
  } catch (error) {
    console.error('Error updating complaint status:', error.stack);
    res.status(500).json({ success: false, message: 'Error updating status', error: error.message });
  }
};

