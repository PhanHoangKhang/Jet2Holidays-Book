import Book from '../models/bookModel.js';
import Review from "../models/reviewModel.js";
import { v2 as cloudinary } from "cloudinary";

const buildDaysAgo = (createdAt) => {
  if (!createdAt) return 0;
  const diffMs = Date.now() - new Date(createdAt).getTime();
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
};

const normalizeReview = (review) => ({
  ...review,
  id: String(review._id),
  daysAgo: buildDaysAgo(review.createdAt)
});

const itemReview = async (req, res) => {
  try {
    const productId = req.params.id;
    const mode = req.query.mode || "view";
    const reviewIdToEdit = req.query.reviewId || null;

    // Find book
    const item = await Book.findById(productId).lean();
    if (!item) {
      return res.status(404).send("Item not found");
    }

    // Get reviews of this book
    const reviews = await Review.find({ bookTitle: item.title }).lean();
    const normalizedReviews = reviews.map(normalizeReview);

    let editReview = null;

    // Edit mode logic
    if (mode === "edit") {
      if (!req.session.user) {
        return res.redirect("/auth/login");
      }

      if (!reviewIdToEdit) {
        return res.status(400).send("Missing reviewId");
      }

      const candidate = await Review.findById(reviewIdToEdit).lean();
      if (!candidate || String(candidate.book) !== String(item._id)) {
        return res.status(404).send("Review not found");
      }

      if (candidate.userEmail !== req.session.user.email) {
        return res.status(403).send("You can only edit your own reviews");
      }

      editReview = normalizeReview(candidate);
    }

    // Render
    res.render("rateExperience", {
      reviews: normalizedReviews,
      item,
      mode,
      editReview,
      currentUser: req.session.user || { email: "" }
    });

  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to load reviews");
  }
};

const addReview = async (req, res) => {
  try {
    const productId = req.params.id;
    const { title, comment, rating } = req.body;

    console.log("Received review submission:", { productId, title, comment, rating });

    const ratingValue = parseFloat(rating);

    // Validate product exists
    const item = await Book.findById(productId).lean();
    if (!item) {
      console.error("Item not found:", productId);
      return res.status(404).send("Item not found");
    }

    // Validate form data
    if (!title || !comment) {
      console.error("Missing title or comment:", { title, comment });
      return res.status(400).send("Missing required fields: title and comment are required");
    }

    if (!rating || isNaN(ratingValue)) {
      console.error("Missing or invalid rating:", rating);
      return res.status(400).send("Missing required field: rating is required");
    }

    if (ratingValue < 1 || ratingValue > 5) {
      console.error("Rating out of range:", ratingValue);
      return res.status(400).send("Invalid rating value: must be between 1 and 5");
    }

    let imageUrl = null;

    // Only upload to Cloudinary if a file was provided
    if (req.file) {
      const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
              {
                folder: "reviews",
                resource_type: "image"
              },
              (error, result) => {
                if (error) reject(error);
                else resolve(result);
              }
            ).end(req.file.buffer);
      });
      imageUrl = result.secure_url;
    }

    const newReview = await Review.create({
      book: item._id,
      bookTitle: item.title,
      userId: req.session.user._id,
      username: req.session.user.username || "Anonymous",
      userEmail: req.session.user.email,
      avatar: req.session.user.avatar || "/assets/user.png",
      rating: ratingValue,
      title,
      text: comment,
      image: imageUrl
    });

    console.log("Review added successfully:", newReview._id);

    // Redirect back to view mode
    res.redirect(`/rating/item/${productId}?mode=view`);
  } catch (error) {
    console.error("Error adding review:", error);
    res.status(500).send("Error submitting review: " + error.message);
  }
};

const updateReview = async (req, res) => {
  try {
    const productId = req.params.id;
    const reviewId = req.params.reviewId;
    const { title, comment, rating } = req.body;

    console.log("Received update review:", { productId, reviewId, title, comment, rating });

    const userEmail = req.session.user.email;

    const item = await Book.findById(productId).lean();
    if (!item) {
      console.error("Item not found:", productId);
      return res.status(404).send("Item not found");
    }

    const review = await Review.findById(reviewId);
    if (!review || String(review.book) !== String(item._id)) {
      console.error("Review not found:", reviewId);
      return res.status(404).send("Review not found");
    }

    const ownsReview = review.userId
      ? String(review.userId) === String(req.session.user._id)
      : review.userEmail === userEmail;

    if (!ownsReview) {
      console.error("User does not own this review");
      return res.status(403).send("You can only edit your own reviews");
    }

    if (!title || !comment) {
      console.error("Missing title or comment:", { title, comment });
      return res.status(400).send("Missing required fields: title and comment are required");
    }

    if (!rating || isNaN(parseFloat(rating))) {
      console.error("Missing or invalid rating:", rating);
      return res.status(400).send("Missing required field: rating is required");
    }

    const ratingValue = parseFloat(rating);

    if (ratingValue < 1 || ratingValue > 5) {
      console.error("Rating out of range:", ratingValue);
      return res.status(400).send("Invalid rating value: must be between 1 and 5");
    }

    let imageUrl = null;

    // Only upload to Cloudinary if a file was provided
    if (req.file) {
      const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
              {
                folder: "reviews",
                resource_type: "image"
              },
              (error, result) => {
                if (error) reject(error);
                else resolve(result);
              }
            ).end(req.file.buffer);
      });
      imageUrl = result.secure_url;
    }

    review.title = title;
    review.text = comment;
    review.rating = ratingValue;
    review.image = imageUrl;

    await review.save();

    console.log("Review updated successfully:", review._id);

    return res.redirect(`/rating/item/${productId}?mode=view`);
  } catch (error) {
    console.error("Error updating review:", error);
    res.status(500).send("Error updating review: " + error.message);
  }
};

const deleteReview = async (req, res) => {
  try {
    const reviewId = req.params.reviewId;
    const userEmail = req.session.user.email;

    const review = await Review.findById(reviewId);
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    const ownsReview = review.userId
      ? String(review.userId) === String(req.session.user._id)
      : review.userEmail === userEmail;

    if (!ownsReview) {
      return res.status(403).json({ message: "You can only delete your own reviews" });
    }

    await review.deleteOne();

    res.status(200).json({ message: "Review deleted successfully" });
  } catch (error) {
    console.error("Error deleting review:", error);
    res.status(500).json({ message: "Error deleting review" });
  }
};

export { itemReview, addReview, updateReview, deleteReview };
