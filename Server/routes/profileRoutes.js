const express = require("express");
const router = express.Router();
const multer = require("multer");
const { storage } = require("../cloudConfig");
const upload = multer({ storage });

const profileController = require("../controllers/profileController");
const { authenticateUser } = require("../utils/middlewares");

// We create a variable for the upload middleware to use it inside our custom handler.
const uploadMiddleware = upload.single('profileImage');

// The problem is inside the 'upload' step. We will add custom error handling to see the hidden error.
router.put("/update", authenticateUser, (req, res, next) => {
    // We run the upload middleware manually to catch any potential errors.
    uploadMiddleware(req, res, (err) => {
        if (err instanceof multer.MulterError) {
            // This catches specific Multer errors (e.g., file too large).
            console.error("MULTER UPLOAD ERROR:", err);
            return res.status(400).json({ message: `File Upload Error: ${err.message}` });
        } else if (err) {
            // This catches other errors that might happen, like a Cloudinary connection issue.
            console.error("UNKNOWN UPLOAD ERROR:", err);
            return res.status(500).json({ message: `An unexpected error occurred during upload: ${err.message}` });
        }
        // If there are no errors, we proceed to the next function (the controller).
        next();
    });
}, profileController.updateProfile);

module.exports = router;

