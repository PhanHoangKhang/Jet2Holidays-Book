import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";
import helmet from "helmet";
import { generalLimiter } from "./middleware/rateLimiter.js";
import shoppingRouter from "./routes/shoppingRouter.js";
import forumRouter from "./routes/forumRouter.js";
import { reviews } from "./data/review.js";
import { communities, threads } from "./data/topic.js";
import authRouter from './routes/authRouter.js';
import session from 'express-session';
import adminRouter from "./routes/adminRouter.js";
import ratingRouter from "./routes/ratingRouter.js";
import dotenv from 'dotenv';
import MongoStore from "connect-mongo";
import { requireAdmin, requireAuth } from "./middleware/auth.js";
import orderRouter from "./routes/orderRouter.js";
import connect from "./config/db.js";
import { calculateCommunityStats } from "./helpers/forumHelpers.js";
import Book from "./models/bookModel.js";
import passport from "./config/passport.js";
import connectCloudinary from "./config/cloudinary.js";
import { buildSitemapXml, getSitemapPaths } from "./utils/sitemap.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

connect()
connectCloudinary()

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Static
app.use(express.static(path.join(__dirname, "public")));
app.use('/uploads', express.static(path.join(__dirname, "uploads")));

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, 'uploads'));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });
app.set('upload', upload);

// 1. Security Headers - Helmet middleware
app.use(helmet({
  contentSecurityPolicy: false, // Disable CSP to allow inline scripts (adjust for production)
  crossOriginEmbedderPolicy: false
}));

// 2. Rate Limiting - Prevent brute force attacks (applied to all routes)
app.use(generalLimiter);

// 3. Body Parsers
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.json({ limit: '10mb' }));

// Session + Cookie Security
app.set('trust proxy', 1);

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URL
  }),
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 1000 * 60 * 60 * 24 * 7
  }
}));

app.use(passport.initialize());
app.use(passport.session());

// Inject session into EJS
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views/pages"));

// Routes

// Home page
app.get("/", async (req, res) => {

  const products = await Book.find({})
  const ratingMap = {};
  
      products.forEach(product => {
          const bookReviews = reviews.filter(r => r.bookTitle === product.title);
  
          let avg = 0;
  
          if (bookReviews.length > 0) {
              let count = 0;
              bookReviews.forEach(r => {
                  count += Math.floor(r.rating);
              });
              avg = (count / bookReviews.length).toFixed(1);
          }
  
          ratingMap[product.title] = avg;
      });

  // Calculate real-time statistics for communities
  const communitiesWithStats = communities.map(community => {
      const stats = calculateCommunityStats(community.id, threads);
      return {
          ...community,
          postsCount: stats.postsCount,
          lastActivity: stats.lastActivity
      };
  });

  res.render("home", { products, ratingMap, communities: communitiesWithStats });
});

// cart page
app.get('/cart', async (req, res) => {
    const products = await Book.find({})
    const ratingMap = {};
  
      products.forEach(product => {
          const bookReviews = reviews.filter(r => r.bookTitle === product.title);
  
          let avg = 0;
  
          if (bookReviews.length > 0) {
              let count = 0;
              bookReviews.forEach(r => {
                  count += Math.floor(r.rating);
              });
              avg = (count / bookReviews.length).toFixed(1);
          }
          ratingMap[product.title] = avg;
      });

  res.render('cart', { products, ratingMap })
})

// Redirect legacy /my-discussions to forum route
app.get('/my-discussions', (req, res) => {
  res.redirect('/forum/my-discussions');
})

// Redirect legacy /login to auth login page
app.get('/login', (req, res) => {
  res.redirect('/auth/login');
})

// Redirect legacy /signup to auth signup page
app.get('/signup', (req, res) => {
  res.redirect('/auth/signup');
})

// Checkout page
app.get('/checkout', requireAuth, (req, res) => {
  res.render('checkout', {error: null})
})


// Sitemap page + XML
const sitemapIgnoredPrefixes = [
  "/admin",
  "/auth",
  "/errors",
  "/js",
  "/login",
  "/orders",
  "/rating",
  "/sitemap",
  "/sitemap.xml",
  "/signup",
  "/uploads"
];

app.get("/sitemap", async (req, res) => {
  const sitemapSections = new Map([
    ["Main", []],
    ["Shopping", []],
    ["Books", []]
  ]);
  const mainPages = sitemapSections.get("Main");
  if (mainPages) {
    mainPages.push({
      name: "Home",
      url: "/"
    });
    mainPages.push({
      name: "Login",
      url: "/auth/login"
    });
    mainPages.push({
      name: "Signup",
      url: "/auth/signup"
    });
    mainPages.push({
      name: "My Discussion",
      url: "/forum/my-discussions"
    });
    const accountUrl = req.session?.user
      ? "/auth/account"
      : "/auth/login?returnTo=/auth/account";

    mainPages.push({
      name: "Account Manage",
      url: accountUrl
    });
  }

  const shoppingPages = sitemapSections.get("Shopping");
  if (shoppingPages) {
    shoppingPages.push({
      name: "Shop",
      url: "/shopping"
    });
    shoppingPages.push({
      name: "Cart",
      url: "/cart"
    });
    shoppingPages.push({
      name: "Checkout",
      url: "/checkout"
    });
  }

  const bookPages = sitemapSections.get("Books");
  if (bookPages) {
    const books = await Book.find().select("title _id").lean();
    books.forEach((book) => {
      bookPages.push({
        name: book.title,
        url: `/shopping/item/${book._id}`
      });
    });
  }

  const sections = Array.from(sitemapSections.entries())
    .filter(([, pages]) => pages.length)
    .map(([title, pages]) => ({ title, pages }));

  res.render("sitemap", { sections });
});

app.get("/sitemap.xml", async (req, res) => {
  const baseUrl = process.env.SITE_URL || `${req.protocol}://${req.get("host")}`;
  const staticPaths = getSitemapPaths(req.app, sitemapIgnoredPrefixes);

  const entries = staticPaths.map((pathValue) => ({
    loc: new URL(pathValue, baseUrl).toString()
  }));

  const books = await Book.find().select("_id updatedAt").lean();
  books.forEach((book) => {
    entries.push({
      loc: new URL(`/shopping/item/${book._id}`, baseUrl).toString(),
      lastmod: book.updatedAt?.toISOString()
    });
  });

  res.setHeader("Content-Type", "application/xml");
  res.send(buildSitemapXml(entries));
});

// Serve user data as JavaScript file
app.get('/js/user-data.js', (req, res) => {
  res.setHeader('Content-Type', 'application/javascript');
  const userData = req.session.user || null;
  res.send(`window.user = ${JSON.stringify(userData)};`);
});

app.get('/errors/only-admin', (req, res) => {
  res.render('admin/onlyAdmin')
})

app.use('/forum', forumRouter);
app.use("/shopping", shoppingRouter);
app.use('/auth', authRouter);
app.use('/admin', requireAdmin, adminRouter);
app.use('/rating', requireAuth, ratingRouter);
app.use('/orders', requireAuth, orderRouter)

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

// orderRouter
