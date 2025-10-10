// server/server.js


import 'dotenv/config';
import express, { json } from 'express';
import cors from 'cors';
import connectDB from './Configs/db.js';
connectDB(); 
import { protect, authorizeRoles } from "./middlewares/auth.js";
import authRoutes from './routes/authRoutes.js';
import complaintRoutes from './routes/complaintRoutes.js';
import dashboardRoutes from "./routes/dashboardRoutes.js";

// Initialize the app
const app = express();



// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));// Allows parsing of JSON request bodies
app.use(cors({
  origin: ["http://localhost:5173","http://localhost:5174"]
}));         // Enables Cross-Origin Resource Sharing



// A simple test route
app.get('/', (req, res) => {
  res.send('Server is working');
});

//Authentication Routes (Public)
app.use('/api/auth', authRoutes);

app.use('/api/complaints', complaintRoutes);

app.use("/api/dashboard", dashboardRoutes);

// This confirms the authMiddleware is working
// app.get('/api/users/me', authMiddleware, (req, res) => {
//   res.json({ 
//     user_id: req.user.id,
//     user_role: req.user.role, 
//     message: 'Protected data retrieved successfully.'
//   });
// });

// Port configuration
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));