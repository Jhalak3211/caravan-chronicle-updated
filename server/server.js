// server/server.js

// 1. Load Environment Variables
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./Configs/db.js');
connectDB(); 

// Initialize the app
const app = express();

// Middlewares
app.use(express.json()); // Allows parsing of JSON request bodies
app.use(cors());         // Enables Cross-Origin Resource Sharing

// A simple test route
app.get('/', (req, res) => {
  res.send('Municipal System API is running! (DB connection coming soon)');
});

// Port configuration
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));