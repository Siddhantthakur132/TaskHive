const User = require("../models/User");
const wrapAsync = require("../utils/asyncWrapper");
const ExpressError = require("../utils/ExpressError");

exports.updateProfile = wrapAsync(
  async (req, res, next) => {
    // --- DEBUGGING LOGS START ---
    // Yeh check karne ke liye ki request controller tak pahunch rahi hai ya nahi.
    console.log("--- UPDATE PROFILE CONTROLLER REACHED ---");
    console.log("Request Body:", req.body);
    console.log("Request File (Image):", req.file);
    console.log("Authenticated User:", req.user);
    // --- DEBUGGING LOGS END ---

    const { name, email } = req.body;
    const userId = req.user.id;

    // 1. Create an object with the fields that are always updated.
    const updateData = {
      name: name,
      email: email,
    };

    // 2. Conditionally add the profile image to the update object
    //    ONLY if a new file has been uploaded.
    if (req.file) {
      updateData.profileImage = {
        url: req.file.path,
        filename: req.file.filename,
      };
    }

    // 3. Perform the update with the safe updateData object.
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true } // {new: true} returns the updated document
    );

    if (!updatedUser) {
      throw new ExpressError(404, "User Not Found");
    }

    res.status(200).json({
      message: "Profile updated successfully",
      user: updatedUser // Send the updated user object back
    });
  }
);

