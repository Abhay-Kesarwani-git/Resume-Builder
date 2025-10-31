/**
 * @fileoverview This file contains the authentication middleware.
 * @module middlewares/authMiddleware
 */

import jwt from 'jsonwebtoken';

/**
 * Protects routes by verifying the JWT token.
 * @async
 * @function protect
 * @param {object} req - The Express request object.
 * @param {object} res - The Express response object.
 * @param {function} next - The next middleware function.
 * @returns {Promise<void>} Calls the next middleware function if the token is valid, otherwise sends a 401 response.
 */
const protect = async (req, res, next) => {
  // Authorization header names are lowercase in Express
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }

  // Extract the actual token (after "Bearer ")
  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId; // Assuming your payload contains userId
    next();
  } catch (error) {
    console.error('Error in auth middleware:', error);
    res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

export default protect;
