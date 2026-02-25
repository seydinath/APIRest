// User.js - Mongoose model for User collection
// This file defines the User schema and exports the User model

const mongoose = require('mongoose');

// Define the User schema
// This schema specifies the structure of user documents in the database
const userSchema = new mongoose.Schema({
  // User's first name - required field
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  // User's last name - required field
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  // User's email address - required and must be unique
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: /.+\@.+\..+/  // Basic email validation
  },
  // User's age
  age: {
    type: Number,
    min: 0,
    max: 150
  },
  // Timestamp for when the user was created and updated
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Middleware to update the updatedAt timestamp before saving
userSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Create and export the User model
// The first argument is the singular name of the collection
// Mongoose will automatically pluralize this to 'users'
const User = mongoose.model('User', userSchema);

module.exports = User;
