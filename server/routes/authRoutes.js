// server/routes/authRoutes.js

// server/routes/authRoutes.js

import express from 'express';
import User from '../models/User.js'; // Correct path and Model import

// FIX: Import CommonJS modules (like bcryptjs and jsonwebtoken) as default objects
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Access the functions from the imported objects
const { genSalt, hash, compare } = bcrypt;
const { sign } = jwt;

const router = express.Router();

// Helper to determine if the login input is an email
const isEmail = (input) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(input);

// @route   POST /api/auth/register
// @desc    Register a new user (citizen)
// @access  Public
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;
  try {
    // 1. Check for existing user
    let user = await User.findOne({ $or: [{ email }, { username }] }); 
    if (user) return res.status(400).json({ msg: 'User already exists with that email or username.' });
    
    // 2. Create and Hash Password
    user = new User({ username, email, password });
    const salt = await genSalt(10); // Uses function from 'bcrypt' object
    user.password = await hash(password, salt); // Uses function from 'bcrypt' object
    await user.save();
    
    // 3. Issue JWT Token
    const payload = { user: { id: user.id, role: user.role } };
    sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' }, (err, token) => { // Uses function from 'jwt' object
      if (err) throw err; 
      res.json({ token }); 
    });
  } catch (err) { 
    console.error(err.message); 
    res.status(500).send('Server Error'); 
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user using email OR username
// @access  Public
router.post('/login', async (req, res) => {
  const { identifier, password } = req.body; 
  try {
    let user;
    
    // 1. Flexible Account Lookup
    if (isEmail(identifier)) { 
        user = await User.findOne({ email: identifier.toLowerCase() }); 
    } 
    else { 
        user = await User.findOne({ username: identifier }); 
    }
    
    if (!user) return res.status(400).json({ msg: 'Invalid Credentials' });
    
    // 2. Password Verification
    const isMatch = await compare(password, user.password); // Uses function from 'bcrypt' object
    if (!isMatch) return res.status(400).json({ msg: 'Invalid Credentials' });
    
    // 3. Issue JWT Token
    const payload = { user: { id: user.id, role: user.role } };
    sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' }, (err, token) => { // Uses function from 'jwt' object
      if (err) throw err; 
      res.json({ token });
    });
  } catch (err) { 
    console.error(err.message); 
    res.status(500).send('Server Error'); 
  }
});

export default router;