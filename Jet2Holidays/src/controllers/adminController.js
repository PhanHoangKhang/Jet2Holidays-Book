import Book from "../models/bookModel.js";
import Order from "../models/orderModel.js";
import User from "../models/userModel.js";
import Thread from "../models/threadModel.js";
import Reply from "../models/replyModel.js";
import NestedReply from "../models/nestedReplyModel.js";
import { v2 as cloudinary } from "cloudinary";

const getProduct = async (req, res) => {
  try {
    const search = req.query.search || '';

    const products = await Book.find({
      title: { $regex: search, $options: 'i' } 
    });

    res.render('admin/admin', { products });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).send('Failed to load products');
  }
};

const getAccount = async (req, res) => {
  const search = (req.query.search || "").toLowerCase();

  const user = await User.find({role: {$ne: 'admin'}})

  const searchAccount = user.filter((u) =>
    u.username.toLowerCase().includes(search) ||
    u.email.toLowerCase().includes(search)
  );

  res.render("admin/accountManage", { users: searchAccount });
};

const viewUserAccount = async(req, res) => {
    const userId = req.params.id

    const user = await User.findById(userId)

    res.render('admin/viewuseraccount', { user })
}

const addProduct = async (req, res) => {
  try {
    const { title, author, price, category } = req.body;

    console.log('Adding new book:', { title, author, price, category });

    // Validate required fields
    if (!title || !author || !price) {
      return res.status(400).json({
        success: false,
        message: 'Title, author, and price are required'
      });
    }

    const existingTitle = await Book.findOne({title})

    if (existingTitle) {
        return res.status(400).json({
            success: false,
            message: 'Title must not be the same'
        })
    }

    // Validate price
    const priceValue = parseFloat(price);
    if (isNaN(priceValue) || priceValue <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Price must be a valid positive number'
      });
    }

    // Check image
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Book image is required'
      });
    }

    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          folder: "books",
          resource_type: "image"
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      ).end(req.file.buffer);
    });

    // Create book using model
    const newBook = new Book({
      title,
      author,
      price: priceValue,
      category: category || 'General',
      image: result.secure_url
    });

    // Save to database
    await newBook.save();

    console.log('Book added successfully:', newBook);

    res.status(201).json({
      success: true,
      message: 'Book added successfully',
      product: newBook
    });

  } catch (error) {
    console.error('Error adding book:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding book',
      error: error.message
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;

    console.log("Deleting book with ID:", productId);

    // Find and delete using Book model
    const deletedBook = await Book.findByIdAndDelete(productId);

    if (!deletedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    console.log("Book deleted successfully:", deletedBook);

    res.json({
      success: true,
      message: "Book deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting book:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting book: " + error.message,
    });
  }
};

const toggleUserStatus = async (req, res) => {
  try {
    const { email } = req.body;

    console.log("Toggling user status for email:", email);

    // Find user
    const user = await User.findOne({email})

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Prevent deactivating admin
    if (user.role === "admin") {
      return res.status(403).json({
        success: false,
        message: "Cannot deactivate admin account",
      });
    }

    // Toggle isActive status
    user.isActive = !user.isActive;
    await user.save();

    console.log("User status updated:", { email, isActive: user.isActive });

    res.json({
      success: true,
      message: `User ${
        user.isActive ? "activated" : "deactivated"
      } successfully`,
      isActive: user.isActive,
    });
  } catch (error) {
    console.error("Error toggling user status:", error);
    res.status(500).json({
      success: false,
      message: "Error updating user status: " + error.message,
    });
  }
};

const updateOrderStatus = async(req, res) => {
    try {
        const { status }  = req.body
        const orderId  = req.params.id

        const order = await Order.findById(orderId)

        if (!order) {
            return res.status(404).json({success: false, message: 'Order not found'})
        }

        order.payment.status = status

        await order.save()

        res.redirect("/admin/orders");

    } catch (error) {
        console.error(err);
        res.status(500).send("Failed to update order status");
    }
}

const deleteUser = async (req, res) => {
  try {
    const email = req.params.email;

    console.log("Deleting user with email:", email);

    // Find user index
   const user = await User.findOne({email})

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Prevent deleting admin
    if (user.role === "admin") {
      return res.status(403).json({
        success: false,
        message: "Cannot delete admin account",
      });
    }

    // Delete user
    await User.deleteOne({ email });

    console.log("User deleted successfully:", email);

    res.json({
      success: true,
      message: "User deleted successfully",
    });

  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting user: " + error.message,
    });
  }
};

const displayorder = async(req, res) => {
    const orders = await Order.find({})

    res.render('admin/orderManagement', {orders})
}

// Forum Management Functions
const getForumManagement = async (req, res) => {
  try {
    const search = req.query.search || '';

    // Fetch all threads with author populated (not archived)
    const threads = await Thread.find({
      isDeleted: false,
      isArchived: { $ne: true }
    })
    .populate('author', 'username')
    .sort({ createdAt: -1 })
    .limit(100);

    // Fetch all replies with author and thread populated (not archived)
    const replies = await Reply.find({
      isDeleted: false,
      isArchived: { $ne: true }
    })
    .populate('author', 'username')
    .populate('threadId', 'title communityId')
    .sort({ createdAt: -1 })
    .limit(100);

    // Fetch all nested replies with author populated (not archived)
    const nestedReplies = await NestedReply.find({
      isDeleted: false,
      isArchived: { $ne: true }
    })
    .populate('author', 'username')
    .populate({
      path: 'replyId',
      select: 'content threadId',
      populate: {
        path: 'threadId',
        select: 'communityId'
      }
    })
    .sort({ createdAt: -1 })
    .limit(100);

    // Fetch archived threads
    const archivedThreads = await Thread.find({
      isDeleted: false,
      isArchived: true
    })
    .populate('author', 'username')
    .sort({ archivedAt: -1 })
    .limit(100);

    // Fetch archived replies
    const archivedReplies = await Reply.find({
      isDeleted: false,
      isArchived: true
    })
    .populate('author', 'username')
    .populate('threadId', 'title communityId')
    .sort({ archivedAt: -1 })
    .limit(100);

    // Fetch archived nested replies
    const archivedNestedReplies = await NestedReply.find({
      isDeleted: false,
      isArchived: true
    })
    .populate('author', 'username')
    .populate({
      path: 'replyId',
      select: 'content threadId',
      populate: {
        path: 'threadId',
        select: 'communityId'
      }
    })
    .sort({ archivedAt: -1 })
    .limit(100);

    res.render('admin/forumManage', { 
      threads,
      replies,
      nestedReplies,
      archivedThreads,
      archivedReplies,
      archivedNestedReplies
    });
  } catch (error) {
    console.error('Error fetching forum data:', error);
    res.status(500).send('Failed to load forum management');
  }
};

const archiveThread = async (req, res) => {
  try {
    const { id } = req.params;
    
    await Thread.findByIdAndUpdate(id, {
      isArchived: true,
      archivedAt: new Date()
    });

    res.json({ success: true, message: 'Thread archived successfully' });
  } catch (error) {
    console.error('Error archiving thread:', error);
    res.status(500).json({ success: false, message: 'Failed to archive thread' });
  }
};

const unarchiveThread = async (req, res) => {
  try {
    const { id } = req.params;
    
    await Thread.findByIdAndUpdate(id, {
      isArchived: false,
      archivedAt: null
    });

    res.json({ success: true, message: 'Thread unarchived successfully' });
  } catch (error) {
    console.error('Error unarchiving thread:', error);
    res.status(500).json({ success: false, message: 'Failed to unarchive thread' });
  }
};

const archiveReply = async (req, res) => {
  try {
    const { id } = req.params;
    
    await Reply.findByIdAndUpdate(id, {
      isArchived: true,
      archivedAt: new Date()
    });

    res.json({ success: true, message: 'Reply archived successfully' });
  } catch (error) {
    console.error('Error archiving reply:', error);
    res.status(500).json({ success: false, message: 'Failed to archive reply' });
  }
};

const unarchiveReply = async (req, res) => {
  try {
    const { id } = req.params;
    
    await Reply.findByIdAndUpdate(id, {
      isArchived: false,
      archivedAt: null
    });

    res.json({ success: true, message: 'Reply unarchived successfully' });
  } catch (error) {
    console.error('Error unarchiving reply:', error);
    res.status(500).json({ success: false, message: 'Failed to unarchive reply' });
  }
};

const archiveNestedReply = async (req, res) => {
  try {
    const { id } = req.params;
    
    await NestedReply.findByIdAndUpdate(id, {
      isArchived: true,
      archivedAt: new Date()
    });

    res.json({ success: true, message: 'Nested reply archived successfully' });
  } catch (error) {
    console.error('Error archiving nested reply:', error);
    res.status(500).json({ success: false, message: 'Failed to archive nested reply' });
  }
};

const unarchiveNestedReply = async (req, res) => {
  try {
    const { id } = req.params;
    
    await NestedReply.findByIdAndUpdate(id, {
      isArchived: false,
      archivedAt: null
    });

    res.json({ success: true, message: 'Nested reply unarchived successfully' });
  } catch (error) {
    console.error('Error unarchiving nested reply:', error);
    res.status(500).json({ success: false, message: 'Failed to unarchive nested reply' });
  }
};

export { 
  getProduct, 
  getAccount, 
  addProduct, 
  deleteProduct, 
  toggleUserStatus, 
  deleteUser, 
  displayorder, 
  updateOrderStatus, 
  viewUserAccount,
  getForumManagement,
  archiveThread,
  unarchiveThread,
  archiveReply,
  unarchiveReply,
  archiveNestedReply,
  unarchiveNestedReply
};
