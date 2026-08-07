import mongoose from "mongoose";

const BookSchema = new mongoose.Schema(
  {
    title: {
       type: String,
       required: true,
    },
    price: {
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    }
  },
  {
    collection: "books",  
    timestamps: true
  }
);

const Book = mongoose.model("Book", BookSchema);

export default Book
