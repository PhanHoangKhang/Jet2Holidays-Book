import express from 'express'
import { requireAuth } from '../middleware/authMiddleware.js'
import * as forumController from '../controllers/forumController.js'
import { upload } from '../middleware/upload.js'

const forumRouter = express.Router() 

// ============= READ ROUTES (GET) =============

// Forum homepage - shows all communities
forumRouter.get('/', forumController.getForumHomepage);

// My Discussions page - shows all user's discussions across all communities
forumRouter.get('/my-discussions', requireAuth, forumController.getMyDiscussions);

// Community page - shows threads for a specific community
forumRouter.get('/discussion/:communityId', forumController.getCommunityThreads);

// Search route - searches across threads
forumRouter.get('/search', forumController.searchThreads);

// Thread detail page - shows specific thread with replies
forumRouter.get('/discussion/:communityId/thread/:threadId', forumController.getThreadDetail);

// ============= CREATE ROUTES (POST) =============

// Create new discussion thread (Protected)
forumRouter.post('/discussion/:communityId/create', requireAuth, upload.single('image'), forumController.createThread);

// Create reply to a thread (Protected)
forumRouter.post('/discussion/:communityId/thread/:threadId/reply', requireAuth, upload.single('image'), forumController.createReply);

// Create nested reply (reply to a reply) (Protected)
forumRouter.post('/discussion/:communityId/thread/:threadId/reply/:replyId/nested', requireAuth, upload.single('image'), forumController.createNestedReply);

// ============= UPDATE ROUTES (PUT) =============

// Edit thread
forumRouter.put('/discussion/:communityId/thread/:threadId', upload.single('image'), forumController.updateThread);

// Edit reply
forumRouter.put('/discussion/:communityId/thread/:threadId/reply/:replyId', upload.single('image'), forumController.updateReply);

// Edit nested reply
forumRouter.put('/discussion/:communityId/thread/:threadId/reply/:replyId/nested/:nestedId', upload.single('image'), forumController.updateNestedReply);

// ============= DELETE ROUTES (DELETE) =============

// Soft delete thread
forumRouter.delete('/discussion/:communityId/thread/:threadId', forumController.deleteThread);

// Soft delete reply
forumRouter.delete('/discussion/:communityId/thread/:threadId/reply/:replyId', forumController.deleteReply);

// Soft delete nested reply
forumRouter.delete('/discussion/:communityId/thread/:threadId/reply/:replyId/nested/:nestedId', forumController.deleteNestedReply);

// ============= LIKE ROUTES (PUT) =============

// Like/Unlike Thread
forumRouter.put('/discussion/:communityId/thread/:threadId/like', requireAuth, forumController.likeThread);

// Like/Unlike Reply
forumRouter.put('/discussion/:communityId/thread/:threadId/reply/:replyId/like', requireAuth, forumController.likeReply);

// Like/Unlike Nested Reply
forumRouter.put('/discussion/:communityId/thread/:threadId/reply/:replyId/nested/:nestedId/like', requireAuth, forumController.likeNestedReply);

export default forumRouter