// server/middleware/auth.js

// server/middleware/auth.js

import pkg from 'jsonwebtoken'; // Import the default package object
import User from '../models/User.js';
const { verify } = pkg;       // Access the 'verify' function from the object

export default function(req, res, next) {
  const token = req.header('x-auth-token');

  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  try {
    // Use the correctly destructured 'verify' function
    const decoded = verify(token, process.env.JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
}