require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./src/models/User");

const verifyUserEmail = async (email) => {
  try {
    // Connect to MongoDB
    await mongoose.connect(
      process.env.MONGO_URI || "mongodb://localhost:27017/car_rental"
    );
    console.log("Connected to MongoDB");

    // Find and update user
    const user = await User.findOneAndUpdate(
      { email: email.toLowerCase() },
      {
        emailVerified: true,
        emailVerifiedAt: new Date(),
      },
      { new: true }
    );

    if (!user) {
      console.log(`❌ User with email "${email}" not found`);
    } else {
      console.log(
        `✅ Email verified successfully for: ${user.name} (${user.email})`
      );
      console.log(`   Role: ${user.role}`);
      console.log(`   Verified: ${user.emailVerified}`);
    }

    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

// Get email from command line argument
const email = process.argv[2];

if (!email) {
  console.log("Usage: node verifyUser.js <email>");
  console.log("Example: node verifyUser.js betitesema19@gmail.com");
  process.exit(1);
}

verifyUserEmail(email);
