import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../models/userModel.js';

dotenv.config();

async function checkUsers() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected\n');

    const users = await User.find().select('name').sort({ name: 1 });
    
    console.log(`📊 Total users in database: ${users.length}\n`);
    console.log('👥 First 20 user names:');
    users.slice(0, 20).forEach((user, index) => {
      console.log(`   ${index + 1}. ${user.name}`);
    });

    // Check for specific names from topic.js
    const searchNames = ['Nam Nguyen', 'Alice Cooper', 'Daniel Park'];
    console.log('\n🔍 Searching for specific names:');
    for (const name of searchNames) {
      const found = await User.findOne({ name });
      console.log(`   ${name}: ${found ? '✅ Found' : '❌ Not found'}`);
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

checkUsers();
