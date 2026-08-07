import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    default: null
  },

  googleId: {
    type: String,
    default: null,
    unique: true,
    sparse: true
  },

  name: {
    type: String,
    trim: true
  },

  phone: String,

  avatar: {
    type: String,
    default: ''
  },

  description: {
    type: String,
    default: ''
  },

  role: {
    type: String,
    enum: ["admin", "user"],
    default: "user",
  },

  isActive: {
    type: Boolean,
    default: true
  },

  resetCodeHash: {
    type: String,
    default: null
  },

  resetCodeExpires: {
    type: Date,
    default: null
  }

}, { timestamps: true });

const User = mongoose.model('User', userSchema);
export default User;
