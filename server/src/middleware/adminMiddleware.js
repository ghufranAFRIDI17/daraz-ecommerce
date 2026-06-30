const adminMiddleware = (req, res, next) => {
  try {
    if (req.user?.isAdmin) return next();
    return res.status(403).json({ message: 'Admin access required' });
  } catch (error) {
    return res.status(403).json({ message: 'Admin access required' });
  }
};

module.exports = adminMiddleware;
