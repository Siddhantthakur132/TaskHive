const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "maheshsecret";

module.exports.authenticateUser = (req, res, next) => {
  // --- DEBUGGING LOGS START ---
  console.log("--- AUTHENTICATE USER MIDDLEWARE REACHED ---");
  try {
    const authHeader = req.headers.authorization;
    console.log("Auth Header:", authHeader);

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("Authentication failed: No token provided.");
      return res.status(401).json({ message: "Authentication failed: No token provided." });
    }

    const token = authHeader.split(" ")[1];
    console.log("Token Extracted:", token);

    // This is the line that might be failing
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log("Token Decoded Successfully:", decoded);

    // Attach decoded user info to req.user
    req.user = { id: decoded.id };

    next(); // Hand off to the next middleware (image upload)
  } catch (err) {
    // If jwt.verify fails, it will be caught here
    console.error("--- JWT VERIFICATION ERROR ---", err.message);
    return res.status(401).json({ message: "Authentication failed: Invalid or expired token." });
  }
};
