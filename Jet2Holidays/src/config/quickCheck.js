import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/userModel.js';

dotenv.config();

async function checkDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    
    // Get total count
    const count = await User.countDocuments();
    console.log(`Total users: ${count}`);
    
    // Get all names
    const users = await User.find().select('name');
    console.log('\nAll user names:');
    users.forEach((user, i) => console.log(`${i + 1}. ${user.name}`));
    
    // Check for specific problematic names
    console.log('\n\nChecking for skipped names:');
    const problematicNames = ['Nam Nguyen', 'Alice Cooper', 'Daniel Park', 'Jessica Morgan'];
    for (const name of problematicNames) {
      const found = await User.findOne({ name });
      console.log(`${name}: ${found ? 'FOUND ✅' : 'NOT FOUND ❌'}`);
    }
    
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkDatabase();
