/**
 * User Model
 * Defines the schema for user authentication
 */

const mongoose = require('mongoose');

// Define User Schema
const userSchema = new mongoose.Schema({
  // Username - must be unique
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters long'],
    maxlength: [30, 'Username cannot exceed 30 characters']
  },
  
  // Email - must be unique and valid
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email address']
  },
  
  // Password - will be hashed before saving
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
  },
  
  // Timestamp for user creation
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create and export User model
const User = mongoose.model('User', userSchema);

module.exports = User;
