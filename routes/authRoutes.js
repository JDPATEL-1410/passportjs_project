/**
 * Authentication Routes
 * Handles user registration, login, and logout
 */

const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const passport = require('passport');
const User = require('../models/User');

/**
 * GET /register
 * Display registration form
 */
router.get('/register', (req, res) => {
  res.render('auth/register', {
    title: 'Register',
    error: req.flash('error'),
    success: req.flash('success')
  });
});

/**
 * POST /register
 * Handle user registration
 */
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, confirmPassword } = req.body;
    
    // Validate input
    if (!username || !email || !password || !confirmPassword) {
      req.flash('error', 'All fields are required');
      return res.redirect('/register');
    }
    
    // Check if passwords match
    if (password !== confirmPassword) {
      req.flash('error', 'Passwords do not match');
      return res.redirect('/register');
    }
    
    // Check if user already exists
    const existingUser = await User.findOne({ 
      $or: [{ email: email.toLowerCase() }, { username }] 
    });
    
    if (existingUser) {
      req.flash('error', 'User with this email or username already exists');
      return res.redirect('/register');
    }
    
    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    // Create new user
    const newUser = new User({
      username,
      email: email.toLowerCase(),
      password: hashedPassword
    });
    
    await newUser.save();
    
    req.flash('success', 'Registration successful! Please log in.');
    res.redirect('/login');
    
  } catch (error) {
    console.error('Registration error:', error);
    req.flash('error', 'An error occurred during registration. Please try again.');
    res.redirect('/register');
  }
});

/**
 * GET /login
 * Display login form
 */
router.get('/login', (req, res) => {
  res.render('auth/login', {
    title: 'Login',
    error: req.flash('error'),
    success: req.flash('success')
  });
});

/**
 * POST /login
 * Handle user login using Passport
 */
router.post('/login', passport.authenticate('local', {
  successRedirect: '/blogs',
  failureRedirect: '/login',
  failureFlash: true
}));

/**
 * GET /logout
 * Handle user logout
 */
router.get('/logout', (req, res) => {
  req.logout((err) => {
    if (err) {
      console.error('Logout error:', err);
      return res.redirect('/');
    }
    req.flash('success', 'You have been logged out successfully');
    res.redirect('/');
  });
});

module.exports = router;
