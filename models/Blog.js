/**
 * Blog Model
 * Defines the schema for blog posts
 */

const mongoose = require('mongoose');

// Define Blog Schema
const blogSchema = new mongoose.Schema({
  // Blog title
  title: {
    type: String,
    required: [true, 'Blog title is required'],
    trim: true,
    minlength: [5, 'Title must be at least 5 characters long'],
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  
  // Blog description/excerpt
  description: {
    type: String,
    required: [true, 'Blog description is required'],
    trim: true,
    minlength: [10, 'Description must be at least 10 characters long'],
    maxlength: [300, 'Description cannot exceed 300 characters']
  },
  
  // Blog content/body
  content: {
    type: String,
    required: [true, 'Blog content is required'],
    minlength: [20, 'Content must be at least 20 characters long']
  },
  
  // Reference to the user who created this blog
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Timestamp for blog creation
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create and export Blog model
const Blog = mongoose.model('Blog', blogSchema);

module.exports = Blog;
