// server/models/Complaint.js

import { Schema, model } from 'mongoose';

const ComplaintSchema = new Schema({
    submitted_by: {
        type: Schema.Types.ObjectId,
        ref: 'User', 
        required: true,
    },
    assigned_to: {
        type: Schema.Types.ObjectId,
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

export default model('Complaint', ComplaintSchema);