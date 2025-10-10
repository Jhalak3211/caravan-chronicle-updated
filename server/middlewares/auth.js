// server/middleware/auth.js

import jwt from 'jsonwebtoken'; // use default import for jsonwebtoken
import User from "../models/User.js";


export const protect = (req, res, next) => {
  const authHeader = req.headers.authorization || req.headers['x-auth-token'];
  const token = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;
  if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user || { id: decoded.id, role: decoded.role }; 
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};


// Role-based access middleware
export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ msg: 'Not authenticated' });

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ msg: 'Access forbidden: insufficient rights' });
    }

    next();
  };
};
