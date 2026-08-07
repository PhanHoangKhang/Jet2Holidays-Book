import mongoose from "mongoose";
import Book from "../models/bookModel.js";
import { products } from "../data/product.js";
import dotenv from "dotenv";

dotenv.config();

const seedBooks = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URL);

        await Book.deleteMany()

        await Book.insertMany(products)

        console.log("Books seeded successfully");
        process.exit();
    } catch (error) {
        console.error("Failed to seed books", error);
        process.exit(1);
    }
}

seedBooks()
