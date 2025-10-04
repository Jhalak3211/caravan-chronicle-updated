// server/models/Complaint.js

const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
    submitted_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', 
        required: true,
    },
    assigned_to: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null, 
    },
    title: {
        type: String, required: true, trim: true, maxlength: 100
    },
    description: {
        type: String, required: true, maxlength: 500
    },
    status: {
        type: String,
        enum: ['OPEN', 'IN_PROGRESS', 'RESOLVED'],
        default: 'OPEN', 
    },
    location: {
        latitude: { type: Number, required: true },
        longitude: { type: Number, required: true },
    },
    photo_url: {
        type: String, 
        required: false, 
    },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Complaint', ComplaintSchema);