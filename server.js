/**
 * server.js - Main Express server file with all CRUD routes
 * This file sets up the Express server, connects to MongoDB, and defines all API routes
 */

// Import required modules
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config({ path: './config/.env' });

// Import the User model
const User = require('./models/User');

// Initialize Express application
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// ============================================================================
// DATABASE CONNECTION
// ============================================================================

/**
 * Connect to MongoDB database
 * Using async/await to handle the connection promise
 */
const connectDatabase = async () => {
  try {
    // Connect to MongoDB using the URI from .env file
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Database connected successfully');
  } catch (error) {
    console.error('Database connection error:', error.message);
    // Exit the process if database connection fails
    process.exit(1);
  }
};

// Call the database connection function
connectDatabase();

// ============================================================================
// ROUTES
// ============================================================================

/**
 * GET Route: Retrieve all users from the database
 * Endpoint: GET /users
 * Response: Array of all users in JSON format
 */
app.get('/users', async (req, res) => {
  try {
    // Query all users from the database
    const users = await User.find();
    
    // Check if users exist
    if (users.length === 0) {
      return res.status(404).json({
        status: 'success',
        message: 'No users found',
        data: users
      });
    }
    
    // Return users with success status
    res.status(200).json({
      status: 'success',
      message: 'Users retrieved successfully',
      count: users.length,
      data: users
    });
  } catch (error) {
    // Handle any server errors
    res.status(500).json({
      status: 'error',
      message: 'Error retrieving users',
      error: error.message
    });
  }
});

/**
 * POST Route: Add a new user to the database
 * Endpoint: POST /users
 * Request body should contain: firstName, lastName, email, age
 * Response: Created user object with ID
 */
app.post('/users', async (req, res) => {
  try {
    // Extract user data from request body
    const { firstName, lastName, email, age } = req.body;
    
    // Validate required fields
    if (!firstName || !lastName || !email) {
      return res.status(400).json({
        status: 'error',
        message: 'Missing required fields: firstName, lastName, email'
      });
    }
    
    // Check if user with this email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        status: 'error',
        message: 'User with this email already exists'
      });
    }
    
    // Create a new user object
    const newUser = new User({
      firstName,
      lastName,
      email,
      age
    });
    
    // Save the user to the database
    await newUser.save();
    
    // Return the created user with success status
    res.status(201).json({
      status: 'success',
      message: 'User created successfully',
      data: newUser
    });
  } catch (error) {
    // Handle validation or server errors
    res.status(500).json({
      status: 'error',
      message: 'Error creating user',
      error: error.message
    });
  }
});

/**
 * PUT Route: Update an existing user by ID
 * Endpoint: PUT /users/:id
 * Request body should contain: firstName, lastName, email, age (any or all fields)
 * Response: Updated user object
 */
app.put('/users/:id', async (req, res) => {
  try {
    // Extract user ID from the URL parameter
    const userId = req.params.id;
    
    // Validate if the provided ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid user ID format'
      });
    }
    
    // Extract update data from request body
    const { firstName, lastName, email, age } = req.body;
    
    // Create an object with fields to update (only include provided fields)
    const updateData = {};
    if (firstName) updateData.firstName = firstName;
    if (lastName) updateData.lastName = lastName;
    if (email) updateData.email = email;
    if (age) updateData.age = age;
    
    // Check if at least one field is provided for update
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        status: 'error',
        message: 'No fields provided for update'
      });
    }
    
    // Find and update the user in the database
    // new: true returns the updated user
    // runValidators: true ensures validation rules are applied
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true, runValidators: true }
    );
    
    // Check if user was found
    if (!updatedUser) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }
    
    // Return the updated user with success status
    res.status(200).json({
      status: 'success',
      message: 'User updated successfully',
      data: updatedUser
    });
  } catch (error) {
    // Handle validation or server errors
    res.status(500).json({
      status: 'error',
      message: 'Error updating user',
      error: error.message
    });
  }
});

/**
 * DELETE Route: Delete a user by ID
 * Endpoint: DELETE /users/:id
 * Response: Deleted user object or confirmation message
 */
app.delete('/users/:id', async (req, res) => {
  try {
    // Extract user ID from the URL parameter
    const userId = req.params.id;
    
    // Validate if the provided ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid user ID format'
      });
    }
    
    // Find and delete the user from the database
    const deletedUser = await User.findByIdAndDelete(userId);
    
    // Check if user was found and deleted
    if (!deletedUser) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }
    
    // Return the deleted user with success status
    res.status(200).json({
      status: 'success',
      message: 'User deleted successfully',
      data: deletedUser
    });
  } catch (error) {
    // Handle any server errors
    res.status(500).json({
      status: 'error',
      message: 'Error deleting user',
      error: error.message
    });
  }
});

// ============================================================================
// WELCOME ROUTE
// ============================================================================

/**
 * GET Route: Welcome message and API information
 * Endpoint: GET /
 * Response: Welcome message with API documentation
 */
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to the User API REST',
    version: '1.0.0',
    endpoints: {
      'GET /users': 'Retrieve all users',
      'POST /users': 'Create a new user',
      'PUT /users/:id': 'Update a user by ID',
      'DELETE /users/:id': 'Delete a user by ID'
    }
  });
});

// ============================================================================
// ERROR HANDLING
// ============================================================================

/**
 * Catch-all route for undefined endpoints
 * Returns a 404 error for any route that doesn't match
 */
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found'
  });
});

// ============================================================================
// SERVER STARTUP
// ============================================================================

// Get the port from environment variables or use default 3000
const PORT = process.env.PORT || 3000;

// Start the Express server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} for API information`);
});
