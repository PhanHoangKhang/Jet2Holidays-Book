import mongoose from 'mongoose';

const nestedReplySchema = new mongoose.Schema({
  replyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Reply',
    required: true,
    index: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: true
  },
  image: {
    type: String,
    default: null
  },
  likes: {
    type: Number,
    default: 0
  },
  likedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  isDeleted: {
    type: Boolean,
    default: false
  },
  deletedAt: {
    type: Date,
    default: null
  },
  isArchived: {
    type: Boolean,
    default: false
  },
  archivedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

// Indexes for fast queries
nestedReplySchema.index({ replyId: 1, isDeleted: 1 });
nestedReplySchema.index({ author: 1 });
nestedReplySchema.index({ createdAt: 1 });

const NestedReply = mongoose.model('NestedReply', nestedReplySchema);
export default NestedReply;
