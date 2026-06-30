const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const ADMIN_EMAIL = 'test@admin.com';
const ADMIN_PASSWORD = 'Admin123';

// @desc    Admin login (hardcoded)
// @route   POST /api/auth/admin/login
// @access  Public
const adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide both email and password' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();

    if (normalizedEmail !== ADMIN_EMAIL || String(password) !== ADMIN_PASSWORD) {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    const token = generateToken({ userId: 'admin', isAdmin: true, email: ADMIN_EMAIL });

    res.json({
      success: true,
      message: 'Admin login successful',
      user: {
        id: 'admin',
        name: 'Admin',
        email: ADMIN_EMAIL,
        loginType: 'admin',
        isAdmin: true,
      },
      token,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    List users (for admin dashboard)
// @route   GET /api/auth/users
// @access  Private (auth required)
const getUsers = async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limitRaw = parseInt(req.query.limit, 10);
    const limit = Math.min(Math.max(limitRaw || 10, 1), 100);

    const search = String(req.query.search || '').trim();
    const filter = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;

    const [users, totalUsers] = await Promise.all([
      User.find(filter)
        .select('-password')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      User.countDocuments(filter),
    ]);

    res.json({
      users: users.map((u) => ({
        id: u._id,
        name: u.name,
        email: u.email,
        loginType: u.loginType,
        isActive: u.isActive,
        lastLogin: u.lastLogin,
        createdAt: u.createdAt,
      })),
      totalUsers,
      page,
      pages: Math.ceil(totalUsers / limit) || 1,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Register new user
// @route   POST /api/auth/signup
// @access  Public
const signup = async (req, res, next) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    // Comprehensive validation
    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ 
        message: 'Please provide all required fields',
        errors: {
          name: !name ? 'Name is required' : null,
          email: !email ? 'Email is required' : null,
          password: !password ? 'Password is required' : null,
          confirmPassword: !confirmPassword ? 'Confirm password is required' : null
        }
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address' });
    }

    // Password validation
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email address' });
    }

    // Create user
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      loginType: 'manual'
    });

    // Generate token
    const token = generateToken(user._id.toString());

    const responseData = {
      success: true,
      message: 'Account created successfully! Welcome to Daraz.com',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        loginType: user.loginType,
        createdAt: user.createdAt
      },
      token
    };

    res.status(201).json(responseData);
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ 
        message: 'Please provide both email and password',
        errors: {
          email: !email ? 'Email is required' : null,
          password: !password ? 'Password is required' : null
        }
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address' });
    }

    // Find user (case-insensitive email)
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      return res.status(401).json({ 
        message: 'Invalid email or password. Please check your credentials and try again.' 
      });
    }

    // Check if user account is active (you could add an isActive field later)
    if (user.isActive === false) {
      return res.status(401).json({ 
        message: 'Your account has been deactivated. Please contact support.' 
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ 
        message: 'Invalid email or password. Please check your credentials and try again.' 
      });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate token
    const token = generateToken(user._id.toString());

    res.json({
      success: true,
      message: `Welcome back, ${user.name}!`,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        loginType: user.loginType,
        lastLogin: user.lastLogin
      },
      token
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Google login simulation
// @route   POST /api/auth/google
// @access  Public
const googleLogin = async (req, res, next) => {
  try {
    const { email, name } = req.body;

    if (!email || !name) {
      return res.status(400).json({ message: 'Please provide email and name from Google' });
    }

    // Check if user exists
    let user = await User.findOne({ email });
    
    if (!user) {
      // Create new user with Google login
      user = await User.create({
        name,
        email,
        password: 'google_auth_' + Date.now(), // Dummy password for Google users
        loginType: 'google'
      });
    } else {
      // Update login type if existing user
      user.loginType = 'google';
      await user.save();
    }

    // Generate token
    const token = generateToken(user._id.toString());

    res.json({
      message: 'Google login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        loginType: user.loginType
      },
      token
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Facebook login simulation
// @route   POST /api/auth/facebook
// @access  Public
const facebookLogin = async (req, res, next) => {
  try {
    const { email, name } = req.body;

    if (!email || !name) {
      return res.status(400).json({ message: 'Please provide email and name from Facebook' });
    }

    // Check if user exists
    let user = await User.findOne({ email });
    
    if (!user) {
      // Create new user with Facebook login
      user = await User.create({
        name,
        email,
        password: 'facebook_auth_' + Date.now(), // Dummy password for Facebook users
        loginType: 'facebook'
      });
    } else {
      // Update login type if existing user
      user.loginType = 'facebook';
      await user.save();
    }

    // Generate token
    const token = generateToken(user._id.toString());

    res.json({
      message: 'Facebook login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        loginType: user.loginType
      },
      token
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    if (req.user?.isAdmin) {
      return res.json({
        user: {
          id: 'admin',
          name: 'Admin',
          email: ADMIN_EMAIL,
          loginType: 'admin',
          isAdmin: true,
        },
      });
    }

    const user = await User.findById(req.user._id).select('-password');
    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        loginType: user.loginType
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  signup,
  login,
  adminLogin,
  googleLogin,
  facebookLogin,
  getMe,
  getUsers
};