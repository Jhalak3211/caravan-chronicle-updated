// server/server.js

// 1. Load Environment Variables
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./Configs/db.js');
connectDB(); 

const authMiddleware = require('./middlewares/auth.js');
const authRoutes = require('./routes/authRoutes.js');

// Initialize the app
const app = express();

// Middlewares
app.use(express.json()); // Allows parsing of JSON request bodies
app.use(cors());         // Enables Cross-Origin Resource Sharing

// Define Routes
app.use('/api/auth', authRoutes); 

// A simple test route
app.get('/', (req, res) => {
  res.send('Municipal System API is running! (DB connection coming soon)');
});

// 1. Authentication Routes (Public: Login/Register)
app.use('/api/auth', authRoutes);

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