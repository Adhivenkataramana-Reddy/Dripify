const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const createAdmin = async () => {
  try {
    const adminEmail = 'admin@dripify.com';
    
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      console.log('Admin user already exists! You can log in with:');
      console.log('Email: admin@dripify.com');
      process.exit();
    }

    // Create the admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: adminEmail,
      password: 'adminpassword',
      role: 'admin'
    });

    console.log('Admin user successfully created!');
    console.log('--------------------------------');
    console.log('You can now log in using these credentials:');
    console.log('Email: admin@dripify.com');
    console.log('Password: adminpassword');
    console.log('--------------------------------');
    
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

createAdmin();
