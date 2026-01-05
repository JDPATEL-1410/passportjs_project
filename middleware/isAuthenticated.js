/**
 * Authentication Middleware
 * Protects routes that require user to be logged in
 */

/**
 * Check if user is authenticated
 * Redirects to login page if not authenticated
 */
const isAuthenticated = (req, res, next) => {
  // Passport adds isAuthenticated() method to request object
  if (req.isAuthenticated()) {
    return next(); // User is authenticated, proceed to next middleware
  }
  
  // User is not authenticated
  req.flash('error', 'Please log in to access this page');
  res.redirect('/login');
};

module.exports = isAuthenticated;
