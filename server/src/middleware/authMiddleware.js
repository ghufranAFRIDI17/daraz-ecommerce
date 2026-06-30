const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret_key');

    // Hardcoded admin token support (no DB record required)
    if (decoded?.isAdmin === true && decoded?.userId === 'admin') {
      req.user = {
        _id: 'admin',
        id: 'admin',
        name: 'Admin',
        email: decoded.email || 'test@admin.com',
        loginType: 'admin',
        isAdmin: true,
      };
      return next();
    }

    const user = await User.findById(decoded.userId).select('-password');

    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

module.exports = authMiddleware;