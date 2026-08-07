import mongoose from "mongoose";
import Review from "../models/reviewModel.js";
import Book from "../models/bookModel.js";
import User from "../models/userModel.js";
import { reviews } from "../data/review.js";
import dotenv from "dotenv";

dotenv.config();

const buildCreatedAt = (daysAgo) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date;
};

const seedReviews = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const users = await User.find();
    const books = await Book.find();

    if (!users.length || !books.length) {
      throw new Error("Users or Books collection is empty");
    }

    const reviewDocs = reviews.map((r) => {
      // tìm book theo title
      const book = books.find(b => b.title === r.bookTitle);
      if (!book) return null;

      // random user
      const user = users[Math.floor(Math.random() * users.length)];

      return {
        book: book._id,
        bookTitle: book.title,

        userId: user._id,
        username: user.username,
        userEmail: user.email,
        avatar: user.avatar || null,

        rating: Math.floor(r.rating), // vì schema max 5, number
        title: r.title,
        text: r.text,

        createdAt: buildCreatedAt(r.daysAgo),
        updatedAt: buildCreatedAt(r.daysAgo)
      };
    }).filter(Boolean);

    await Review.deleteMany()

    await Review.insertMany(reviewDocs);

    console.log("Reviews seeded successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedReviews();

