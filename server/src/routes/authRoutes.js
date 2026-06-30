const express = require('express');
const { signup, login, adminLogin, googleLogin, facebookLogin, getMe, getUsers } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/admin/login', adminLogin);
router.post('/google', googleLogin);
router.post('/facebook', facebookLogin);
router.get('/me', authMiddleware, getMe);
router.get('/users', authMiddleware, adminMiddleware, getUsers);

module.exports = router;