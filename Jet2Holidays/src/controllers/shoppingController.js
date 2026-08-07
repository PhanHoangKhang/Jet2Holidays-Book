import Book from "../models/bookModel.js";
import Review from "../models/reviewModel.js";
import Order from "../models/orderModel.js";

const buildDaysAgo = (createdAt) => {
  if (!createdAt) return 0;
  const diffMs = Date.now() - new Date(createdAt).getTime();
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
};

const itemDisplay = async (req, res) => {
  try {
    const search = (req.query.search || "").toLowerCase();
    const ratingMap = {};
    const feature = (req.query.feature || "").toLowerCase();

    const products = await Book.aggregate([
      {
        $match: {
          title: { $regex: search, $options: "i" }
        }
      },
      { $sample: { size: 100 } }
    ]);

    const bookTitles = products.map((p) => p.title);

    const reviews = await Review.find({
      bookTitle: { $in: bookTitles },
    }).lean();
    const normalizedReviews = reviews.map((review) => ({
      ...review,
      daysAgo: buildDaysAgo(review.createdAt)
    }));

    // Calculate average rating per book
    bookTitles.forEach((title) => {
      const reviewsOfBook = normalizedReviews.filter((r) => r.bookTitle === title);

      let avg = 0;
      if (reviewsOfBook.length > 0) {
        const sum = reviewsOfBook.reduce((total, r) => total + Math.floor(r.rating), 0);
        avg = (sum / reviewsOfBook.length).toFixed(1);
      }

      ratingMap[title] = avg;
    });

    res.render("shopping", {
      products,
      reviews: normalizedReviews,
      ratingMap,
      searchQuery: search,
      featureQuery: feature,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to load books");
  }
};

const getItem = async (req, res) => {
  try {
    const productId = req.params.id;
    const ratingMap = {};

    // Get current book
    const item = await Book.findById(productId).lean();
    if (!item) {
      return res.status(404).send("Item not found");
    }

    // Get related products
    const products = await Book.find({ _id: { $ne: productId } })
      .limit(8)
      .lean();

    // Get ALL reviews for item + related books
    const bookTitles = [item.title, ...products.map((p) => p.title)];

    const reviews = await Review.find({
      bookTitle: { $in: bookTitles },
    }).lean();
    const normalizedReviews = reviews.map((review) => ({
      ...review,
      daysAgo: buildDaysAgo(review.createdAt)
    }));

    // Calculate average rating per book
    bookTitles.forEach((title) => {
      const reviewsOfBook = normalizedReviews.filter((r) => r.bookTitle === title);

      let avg = 0;
      if (reviewsOfBook.length > 0) {
        const sum = reviewsOfBook.reduce((total, r) => total + Math.floor(r.rating), 0);
        avg = (sum / reviewsOfBook.length).toFixed(1);
      }

      ratingMap[title] = avg;
    });

    // Reviews for current item only
    const itemReviews = normalizedReviews.filter((r) => r.bookTitle === item.title);

    res.render("item", {
      item,
      products,
      reviews: itemReviews,
      ratingMap,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to load item");
  }
};

const placeOrder = async (req, res) => {
  const { fullname, email, phone, address, payment, cartData } = req.body;

  // Validate inputs
  if (!fullname || !email || !phone || !address || !payment || !cartData) {
    return res.render("checkout", {
      user: req.session.user,
      error: "Please fill in all required fields",
    });
  }

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!validEmail) {
    return res.render("checkout", {
      user: req.session.user,
      error: "Your email must be in the valid format",
    });
  }

  const validPhone = /^0\d{9}$/.test(phone);

  if (!validPhone) {
    return res.render("checkout", {
      user: req.session.user,
      error: "Your phone number must start with 0 and have 10 digits",
    });
  }

  // Parse cart safely
  let items;
  try {
    items = JSON.parse(cartData);
  } catch (err) {
    return res.render("checkout", {
      user: req.session.user,
      error: "Invalid cart data",
    });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.render("checkout", {
      user: req.session.user,
      error: "Your cart is empty",
    });
  }

  // Calculate total
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const order = new Order({
    userId: req.session.user._id,
    items: items.map((item) => ({
      productId: item.productId || item.id || item._id,
      title: item.title,
      price: item.price,
      quantity: item.quantity,
      image: item.image || "",
    })),
    shipping: {
      fullname,
      email,
      phone,
      address,
    },
    payment: {
      method: payment,
    },
    total,
  });

  await order.save();

  if (payment === 'VNPAY QR Code') {
    return res.redirect(`/orders/payment/${order._id}`)
  } 

  // Clear cart
  res.redirect("/orders?success=true");
};

const getOrder = async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.session.user._id,
    }).sort({ createdAt: -1 });

    res.render("myorder", {
      user: req.session.user,
      orders,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to load orders");
  }
};

export { itemDisplay, getItem, placeOrder, getOrder };
