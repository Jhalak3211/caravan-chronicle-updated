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
    if (!['citizen', 'user'].includes(req.user.role)) {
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

    if (!title.trim() || !description.trim()) {
      return res.status(400).json({ success: false, message: 'Title and description are required' });
    }

    // Optional photo
    const photo_url = req.file?.path || '';

    const complaintData = {
      submitted_by: req.user.id, // must match JWT payload user.id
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

    const complaint = await Complaint.create(complaintData);

    return res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully',
      complaint,
    });

  } catch (error) {
    console.error('Error submitting complaint:', error.stack);
    return res.status(500).json({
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
    if (!req.user || !req.user.id) {
      return res.status(401).json({ success: false, message: 'User not authenticated' });
    }

    let filter = {};
    if (req.user.role === 'citizen') filter.submitted_by = req.user.id;
    if (req.user.role === 'staff') filter.assigned_to = req.user.id;
    // Admin sees all

    const complaints = await Complaint.find(filter)
      .populate('submitted_by', 'username email')
      .populate('assigned_to', 'username email')
      .sort({ createdAt: -1 });

    return res.status(200).json(complaints);
  } catch (error) {
    console.error('Error fetching complaints:', error.stack);
    return res.status(500).json({ success: false, message: 'Error fetching complaints', error: error.message });
  }
};

/**
 * Assign Complaint — admin assigns complaint to staff
 */
export const assignComplaint = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const { complaintId, staffId } = req.body;

    const complaint = await Complaint.findByIdAndUpdate(
      complaintId,
      { assigned_to: staffId, status: 'ASSIGNED', updated_at: Date.now() },
      { new: true }
    )
      .populate('assigned_to', 'username email')
      .populate('submitted_by', 'username email');

    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found' });

    return res.status(200).json({ success: true, message: 'Complaint assigned successfully', complaint });
  } catch (error) {
    console.error('Error assigning complaint:', error.stack);
    return res.status(500).json({ success: false, message: 'Error assigning complaint', error: error.message });
  }
};

/**
 * Update Complaint Status — staff/admin
 */
export const updateComplaintStatus = async (req, res) => {
  try {
    const { complaintId, status, remarks } = req.body;
    const validStatuses = ['OPEN', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const complaint = await Complaint.findById(complaintId);
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found' });

    if (req.user.role === 'staff' && status === 'ASSIGNED') {
      return res.status(400).json({ success: false, message: 'Staff cannot reassign complaint' });
    }

    complaint.status = status;
    complaint.remarks = remarks || complaint.remarks;
    complaint.updated_at = Date.now();
    await complaint.save();

    return res.status(200).json({ success: true, message: 'Status updated successfully', complaint });
  } catch (error) {
    console.error('Error updating complaint status:', error.stack);
    return res.status(500).json({ success: false, message: 'Error updating status', error: error.message });
  }
};


