// User data structure in db

const mongoose = require('mongoose'); // Import mongoose library to define the schema

const userSchema = new mongoose.Schema({
    name: { type: String, required: true }, // User's name, required field
    email: { type: String, required: true, unique: true }, // User's email, required and must be unique
    password: { type: String, required: true }, // User's password, required field
    role: { type: String, enum: ['admin', 'user'], default: 'user' }, }, { timestamps: true }); // User's role, can be 'admin' or 'user', defaults to 'user', and timestamps for createdAt and updatedAt

module.exports = mongoose.model('User', userSchema); // Export the User model based on the defined schema