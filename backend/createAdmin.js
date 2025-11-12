const User = require('./src/models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const createAdmin = async () => {
  try {
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@example.com' });
    if (existingAdmin) {
      console.log('Admin user already exists');
      process.exit(0);
    }

    const admin = new User({
      name: 'Admin',
      email: 'admin@example.com',
      password: 'admin123', // Change this in production!
      role: 'Admin', // Must match the enum values exactly: 'Customer', 'Agent', or 'Admin'
      emailVerified: true
    });
    
    const salt = await bcrypt.genSalt(10);
    admin.password = await bcrypt.hash(admin.password, salt);
    
    await admin.save();
    console.log(' Admin user created successfully');
    console.log('Email: admin@example.com');
    console.log('Password: admin123');
    console.log('\n WARNING: Change these credentials in production!');
    process.exit(0);
  } catch (error) {
    console.error(' Error creating admin user:', error.message);
    process.exit(1);
  }
};

createAdmin().catch(console.error);