//token verification for protected routes

const jwt = require("jsonwebtoken"); // Import jsonwebtoken library for token generation and verification

module.exports = function (req, res, next) {
  const token = req.header("Authorization")?.replace("Bearer ", ""); // Extract the token from the Authorization header, removing the 'Bearer ' prefix if it exists
  if (!token) return res.status(401).json({ msg: "No token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verify the token using the secret key and decode the payload
    req.user = decoded; // Attach the decoded user information to the request object for use in subsequent middleware or route handlers
    next(); // Call the next middleware or route handler
  } catch (err) {
    res.status(401).json({ msg: "Invalid token" }); // If token verification fails, return a 401 status with an error message
  }
};
