import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import { users } from '../data/user.js';
import User from '../models/userModel.js';
import dotenv from "dotenv";

dotenv.config();

async function seedUsers() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('MongoDB connected');

    await User.deleteMany();

    const hashedUsers = await Promise.all(
      users.map(async (user) => {
        const hashedPassword = await bcrypt.hash(user.password, 10);

        return {
          ...user,
          password: hashedPassword
        };
      })
    );

    await User.insertMany(hashedUsers);
    console.log('Users seeded successfully');

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seedUsers();
