const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

(async () => {
  const adminExists = await User.findOne({ role: 'Admin' });
  if (!adminExists) {
    const admin = new User({
      name: 'Default Admin',
      email: process.env.ADMIN_EMAIL || 'admin@carrental.com',
      password: process.env.ADMIN_PASSWORD || 'admin1234',
      role: 'Admin',
      emailVerified: true,
    });
    await admin.save();
    console.log('Default admin seeded');
  } else {
    console.log('Admin already exists');
  }
  mongoose.disconnect();
})();