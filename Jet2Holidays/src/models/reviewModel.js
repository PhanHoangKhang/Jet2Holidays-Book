import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
      required: true
    },

    bookTitle: {
        type: String,
        required: true
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    
    username: {
      type: String,
      required: true
    },

    userEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },

    avatar: {
      type: String,
      default: null,
    },

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },

    image: {
        type: String
    },

    title: {
      type: String,
      required: true,
      maxlength: 100
    },

    text: {
      type: String,
      required: true,
      maxlength: 1000
    }
  },
  {
    collection: "reviews",  
    timestamps: true
  }
);

const Review = mongoose.model('Review', reviewSchema);

export default Review
