//register and login endpoints

const router = require("express").Router(); // Import the Express router to define routes for authentication middleware
const bcrypt = require("bcrypt"); // Import bcrypt library for password hashing
const jwt = require("jsonwebtoken"); // Import jsonwebtoken library for token generation and verification
const User = require("../models/User");

//Register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body; // Extract name, email, and password from the request body
    let user = await User.findOne({ email }); // Check if a user with the provided email already exists
    if (user) {
      return res.status(400).json({ message: "User already exists" }); // If user exists, return a 400 status with an error message
    }
    const salt = await bcrypt.genSalt(10); // Generate a salt for password hashing
    const hashed = await bcrypt.hash(password, salt); // Hash the password using the generated salt
    user = new User({ name, email, password: hashed }); // Create a new user instance with the provided name, email, and hashed password
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    }); // Generate a JWT token with the user's ID as payload, using a secret key and setting an expiration time of 7 days
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email },
    }); // Return the generated token and user information in the response
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

//Login
router.post("/login", async (req, res) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if (!user) return res.status(400).json({message: "Invalid credentials"});

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({message: "Invalid credentials"});

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: "7d"});
        res.json({token, user: {id: user._id, name: user.name, email: user.email}});
    }
    catch (err) {
        res.status(500).json({message: "Server error"});
    }
})


module.exports = router; // Export the router to be used in the main application file