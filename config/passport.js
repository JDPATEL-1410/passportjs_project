/**
 * Passport.js Configuration
 * Configures Passport Local Strategy for authentication
 */

const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');
const User = require('../models/User');

/**
 * Configure Passport authentication
 * @param {Object} passport - Passport instance
 */
module.exports = function(passport) {
  
  /**
   * Local Strategy Configuration
   * Authenticates user with email and password
   */
  passport.use(
    new LocalStrategy(
      { usernameField: 'email' }, // Use email instead of username
      async (email, password, done) => {
        try {
          // Find user by email
          const user = await User.findOne({ email: email.toLowerCase() });
          
          // Check if user exists
          if (!user) {
            return done(null, false, { message: 'Invalid email or password' });
          }
          
          // Compare provided password with hashed password
          const isMatch = await bcrypt.compare(password, user.password);
          
          if (!isMatch) {
            return done(null, false, { message: 'Invalid email or password' });
          }
          
          // Authentication successful
          return done(null, user);
          
        } catch (error) {
          return done(error);
        }
      }
    )
  );
  
  /**
   * Serialize User
   * Determines which data of the user object should be stored in the session
   */
  passport.serializeUser((user, done) => {
    done(null, user.id);
  });
  
  /**
   * Deserialize User
   * Retrieves user object from the session
   */
  passport.deserializeUser(async (id, done) => {
    try {
      const user = await User.findById(id);
      done(null, user);
    } catch (error) {
      done(error);
    }
  });
};
