/**
 * Blog Routes
 * Handles all blog-related operations (CRUD)
 */

const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');
const isAuthenticated = require('../middleware/isAuthenticated');

/**
 * GET /blogs
 * Display all blogs (public)
 */
router.get('/', async (req, res) => {
  try {
    // Fetch all blogs and populate author information
    const blogs = await Blog.find()
      .populate('author', 'username')
      .sort({ createdAt: -1 }); // Sort by newest first
    
    res.render('blogs/index', {
      title: 'All Blogs',
      blogs,
      user: req.user,
      error: req.flash('error'),
      success: req.flash('success')
    });
  } catch (error) {
    console.error('Error fetching blogs:', error);
    req.flash('error', 'Error loading blogs');
    res.redirect('/');
  }
});

/**
 * GET /blogs/new
 * Display form to create new blog (protected)
 */
router.get('/new', isAuthenticated, (req, res) => {
  res.render('blogs/new', {
    title: 'Create New Blog',
    user: req.user,
    error: req.flash('error')
  });
});

/**
 * POST /blogs
 * Create new blog (protected)
 */
router.post('/', isAuthenticated, async (req, res) => {
  try {
    const { title, description, content } = req.body;
    
    // Validate input
    if (!title || !description || !content) {
      req.flash('error', 'All fields are required');
      return res.redirect('/blogs/new');
    }
    
    // Create new blog
    const newBlog = new Blog({
      title,
      description,
      content,
      author: req.user._id
    });
    
    await newBlog.save();
    
    req.flash('success', 'Blog created successfully!');
    res.redirect('/blogs');
    
  } catch (error) {
    console.error('Error creating blog:', error);
    req.flash('error', 'Error creating blog. Please try again.');
    res.redirect('/blogs/new');
  }
});

/**
 * GET /blogs/:id
 * Display single blog (public)
 */
router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
      .populate('author', 'username email');
    
    if (!blog) {
      req.flash('error', 'Blog not found');
      return res.redirect('/blogs');
    }
    
    res.render('blogs/show', {
      title: blog.title,
      blog,
      user: req.user,
      error: req.flash('error'),
      success: req.flash('success')
    });
  } catch (error) {
    console.error('Error fetching blog:', error);
    req.flash('error', 'Error loading blog');
    res.redirect('/blogs');
  }
});

/**
 * GET /blogs/:id/edit
 * Display form to edit blog (protected, author only)
 */
router.get('/:id/edit', isAuthenticated, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      req.flash('error', 'Blog not found');
      return res.redirect('/blogs');
    }
    
    // Check if current user is the author
    if (blog.author.toString() !== req.user._id.toString()) {
      req.flash('error', 'You are not authorized to edit this blog');
      return res.redirect('/blogs');
    }
    
    res.render('blogs/edit', {
      title: 'Edit Blog',
      blog,
      user: req.user,
      error: req.flash('error')
    });
  } catch (error) {
    console.error('Error fetching blog for edit:', error);
    req.flash('error', 'Error loading blog');
    res.redirect('/blogs');
  }
});

/**
 * PUT /blogs/:id
 * Update blog (protected, author only)
 */
router.put('/:id', isAuthenticated, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      req.flash('error', 'Blog not found');
      return res.redirect('/blogs');
    }
    
    // Check if current user is the author
    if (blog.author.toString() !== req.user._id.toString()) {
      req.flash('error', 'You are not authorized to edit this blog');
      return res.redirect('/blogs');
    }
    
    const { title, description, content } = req.body;
    
    // Validate input
    if (!title || !description || !content) {
      req.flash('error', 'All fields are required');
      return res.redirect(`/blogs/${req.params.id}/edit`);
    }
    
    // Update blog
    blog.title = title;
    blog.description = description;
    blog.content = content;
    
    await blog.save();
    
    req.flash('success', 'Blog updated successfully!');
    res.redirect(`/blogs/${blog._id}`);
    
  } catch (error) {
    console.error('Error updating blog:', error);
    req.flash('error', 'Error updating blog. Please try again.');
    res.redirect(`/blogs/${req.params.id}/edit`);
  }
});

/**
 * DELETE /blogs/:id
 * Delete blog (protected, author only)
 */
router.delete('/:id', isAuthenticated, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      req.flash('error', 'Blog not found');
      return res.redirect('/blogs');
    }
    
    // Check if current user is the author
    if (blog.author.toString() !== req.user._id.toString()) {
      req.flash('error', 'You are not authorized to delete this blog');
      return res.redirect('/blogs');
    }
    
    await Blog.findByIdAndDelete(req.params.id);
    
    req.flash('success', 'Blog deleted successfully!');
    res.redirect('/blogs');
    
  } catch (error) {
    console.error('Error deleting blog:', error);
    req.flash('error', 'Error deleting blog. Please try again.');
    res.redirect('/blogs');
  }
});

module.exports = router;
