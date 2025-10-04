// server/server.js


import 'dotenv/config';
import express, { json } from 'express';
import cors from 'cors';
import connectDB from './Configs/db.js';
connectDB(); 

import authMiddleware from './middlewares/auth.js';
import authRoutes from './routes/authRoutes.js';
import complaintRoutes from './routes/complaintRoutes.js';

// Initialize the app
const app = express();

// Middlewares
app.use(json()); // Allows parsing of JSON request bodies
app.use(cors());         // Enables Cross-Origin Resource Sharing

// Define Routes
app.use('/api/auth', authRoutes); 

// A simple test route
app.get('/', (req, res) => {
  res.send('Municipal System API is running! (DB connection coming soon)');
});

// 1. Authentication Routes (Public: Login/Register)
app.use('/api/auth', authRoutes);

app.use('/api/complaints', complaintRoutes);

// This confirms the authMiddleware is working
app.get('/api/users/me', authMiddleware, (req, res) => {
  res.json({ 
    user_id: req.user.id,
    user_role: req.user.role, 
    message: 'Protected data retrieved successfully.'
  });
});

// Port configuration
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));