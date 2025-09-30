const mongoose = require("mongoose");

// Connect to MongoDB
module.exports.connectDb = async () => {
    // Make sure this variable name EXACTLY matches the one in your .env file
    await mongoose.connect(process.env.MONGO_URI);
};
