/**
 * Forum Controller
 * Handles all business logic for forum operations
 */

import { communities } from '../data/topic.js';
import Thread from '../models/threadModel.js';
import Reply from '../models/replyModel.js';
import NestedReply from '../models/nestedReplyModel.js';
import { parseDate, formatTimestamp } from '../helpers/dateHelpers.js';
import { calculateCommunityStats } from '../helpers/forumHelpers.js';
import { v2 as cloudinary } from "cloudinary";

// ============= READ OPERATIONS (GET) =============

/**
 * Display forum homepage with all communities
 */
export const getForumHomepage = async (req, res) => {
    try {
        // Get all threads from database for stats calculation
        const allThreads = await Thread.find({ isDeleted: { $ne: true }, isArchived: { $ne: true } }).lean();
        const allReplies = await Reply.find({ isDeleted: { $ne: true }, isArchived: { $ne: true } }).lean();
        const allNestedReplies = await NestedReply.find({ isDeleted: { $ne: true }, isArchived: { $ne: true } }).lean();

        // Calculate real-time statistics for each community
        const communitiesWithStats = await Promise.all(communities.map(async community => {
            const communityThreads = allThreads.filter(t => t.communityId === community.id);
            const threadIds = communityThreads.map(t => t._id.toString());
            
            const communityReplies = allReplies.filter(r => threadIds.includes(r.threadId.toString()));
            const replyIds = communityReplies.map(r => r._id.toString());
            const communityNestedReplies = allNestedReplies.filter(nr => replyIds.includes(nr.replyId.toString()));
            
            const postsCount = communityThreads.length + communityReplies.length + communityNestedReplies.length;
            
            // Get last activity
            let lastActivity = 'No activity';
            if (communityThreads.length > 0) {
                const sortedThreads = communityThreads.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                const lastThread = sortedThreads[0];
                const timeDiff = Date.now() - new Date(lastThread.createdAt).getTime();
                const minutes = Math.floor(timeDiff / 60000);
                const hours = Math.floor(minutes / 60);
                const days = Math.floor(hours / 24);
                
                if (minutes < 60) lastActivity = `${minutes}m ago`;
                else if (hours < 24) lastActivity = `${hours}h ago`;
                else if (days === 1) lastActivity = 'Yesterday';
                else if (days < 7) lastActivity = `${days} days ago`;
                else lastActivity = `${Math.floor(days / 7)} week${Math.floor(days / 7) > 1 ? 's' : ''} ago`;
            }
            
            return {
                ...community,
                postsCount,
                lastActivity
            };
        }));

        res.render('forum', { communities: communitiesWithStats });
    } catch (error) {
        console.error('Error loading forum homepage:', error);
        res.status(500).send('Error loading forum');
    }
};

/**
 * Display user's personal discussions across all communities
 */
export const getMyDiscussions = async (req, res) => {
    if (!req.session.user) {
        return res.redirect('/auth/login');
    }

    // Helper function to format date
    const formatDate = (date) => {
        if (!date) return 'Unknown';
        const d = new Date(date);
        const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return d.toLocaleDateString('en-US', options);
    };

    try {
        // Filter threads by current user (exclude soft-deleted and archived)
        const userThreads = await Thread.find({ 
            author: req.session.user._id,
            isDeleted: { $ne: true },
            isArchived: { $ne: true }
        })
        .populate('author', 'name username avatar')
        .sort({ createdAt: -1 })
        .lean();

        // Add community name and format dates for each thread
        const threadsWithCommunity = userThreads.map(thread => {
            const community = communities.find(c => c.id === thread.communityId);
            return {
                ...thread,
                communityName: community ? community.name : 'Unknown',
                author: {
                    name: thread.author.name || thread.author.username,
                    avatar: thread.author.avatar || '/assets/user.png'
                },
                createdAt: formatDate(thread.createdAt),
                modifiedAt: formatDate(thread.updatedAt)
            };
        });

        res.render('my-discussions', { 
            threads: threadsWithCommunity,
            communities
        });
    } catch (error) {
        console.error('Error loading user discussions:', error);
        res.status(500).send('Error loading discussions');
    }
};

/**
 * Display threads for a specific community
 */
export const getCommunityThreads = async (req, res) => {
    const communityId = req.params.communityId;
    const sort = req.query.sort;
    const myDiscussions = req.query.myDiscussions === 'true';

    // Find the community
    const community = communities.find(c => c.id === communityId);
    
    if (!community) {
        return res.status(404).send("Community not found");
    }

    // Helper function to format date
    const formatDate = (date) => {
        if (!date) return 'Unknown';
        const d = new Date(date);
        const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return d.toLocaleDateString('en-US', options);
    };

    try {
        // Build query
        const query = { 
            communityId: communityId,
            isDeleted: { $ne: true },
            isArchived: { $ne: true }
        };

        // Filter by current user if myDiscussions is true
        if (myDiscussions && req.session.user) {
            query.author = req.session.user._id;
        }

        // Sort threads
        const sortOrder = sort === "oldest" ? { createdAt: 1 } : { createdAt: -1 };

        const communityThreads = await Thread.find(query)
            .populate('author', 'name username avatar')
            .sort(sortOrder)
            .lean();

        // Format author names and dates
        const formattedThreads = communityThreads.map(thread => ({
            ...thread,
            author: {
                name: thread.author.name || thread.author.username,
                avatar: thread.author.avatar || '/assets/user.png'
            },
            createdAt: formatDate(thread.createdAt),
            modifiedAt: formatDate(thread.updatedAt)
        }));

        // Set cache control headers to prevent browser caching
        res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
        res.set('Pragma', 'no-cache');
        res.set('Expires', '0');

        res.render('community', { 
            community, 
            threads: formattedThreads, 
            communities,
            sort 
        });
    } catch (error) {
        console.error('Error loading community threads:', error);
        res.status(500).send('Error loading threads');
    }
};

/**
 * Search across threads
 */
export const searchThreads = async (req, res) => {
    const searchQuery = req.query.q || '';
    const communityFilter = req.query.community || '';

    let results = [];

    // Helper function to format date
    const formatDate = (date) => {
        if (!date) return 'Unknown';
        const d = new Date(date);
        const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return d.toLocaleDateString('en-US', options);
    };

    try {
        if (searchQuery.trim()) {
            // Build search query
            const dbQuery = {
                isDeleted: { $ne: true },
                isArchived: { $ne: true },
                $or: [
                    { title: { $regex: searchQuery, $options: 'i' } },
                    { content: { $regex: searchQuery, $options: 'i' } }
                ]
            };

            // Filter by community if specified
            if (communityFilter) {
                dbQuery.communityId = communityFilter;
            }

            results = await Thread.find(dbQuery)
                .populate('author', 'name username avatar')
                .sort({ createdAt: -1 })
                .lean();

            // Format author names and dates
            results = results.map(thread => ({
                ...thread,
                author: {
                    name: thread.author.name || thread.author.username,
                    avatar: thread.author.avatar || '/assets/user.png'
                },
                createdAt: formatDate(thread.createdAt),
                modifiedAt: formatDate(thread.updatedAt)
            }));
        }

        // Helper function to highlight search terms
        const highlightText = (text, query) => {
            if (!query || !text) return text;
            const regex = new RegExp(`(${query})`, 'gi');
            return text.replace(regex, '<mark>$1</mark>');
        };

        res.render('search-results', {
            searchQuery,
            communityFilter,
            results,
            communities,
            highlightText
        });
    } catch (error) {
        console.error('Error searching threads:', error);
        res.status(500).send('Error searching threads');
    }
};

/**
 * Display specific thread with replies
 */
export const getThreadDetail = async (req, res) => {
    const communityId = req.params.communityId;
    const threadId = req.params.threadId;

    // Find the community
    const community = communities.find(c => c.id === communityId);
    
    if (!community) {
        return res.status(404).send("Community not found");
    }

    // Helper function to format date
    const formatDate = (date) => {
        if (!date) return 'Unknown';
        const d = new Date(date);
        const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return d.toLocaleDateString('en-US', options);
    };

    try {
        // Find the thread
        const thread = await Thread.findOne({ 
            _id: threadId, 
            communityId: communityId,
            isDeleted: { $ne: true },
            isArchived: { $ne: true }
        })
        .populate('author', 'name username avatar')
        .lean();

        if (!thread) {
            // Thread not found or deleted - redirect back to community
            return res.redirect(`/forum/discussion/${communityId}`);
        }

        // Increment view count
        await Thread.findByIdAndUpdate(threadId, { $inc: { views: 1 } });
        thread.views = (thread.views || 0) + 1;

        // Get all replies for this thread
        const replies = await Reply.find({ 
            threadId: threadId,
            isDeleted: { $ne: true },
            isArchived: { $ne: true }
        })
        .populate('author', 'name username avatar')
        .sort({ createdAt: 1 })
        .lean();

        // Get all nested replies for these replies
        const replyIds = replies.map(r => r._id);
        const nestedReplies = await NestedReply.find({ 
            replyId: { $in: replyIds },
            isDeleted: { $ne: true },
            isArchived: { $ne: true }
        })
        .populate('author', 'name username avatar')
        .sort({ createdAt: 1 })
        .lean();

        // Group nested replies by parent reply ID
        const nestedByReply = {};
        nestedReplies.forEach(nested => {
            const replyIdStr = nested.replyId.toString();
            if (!nestedByReply[replyIdStr]) {
                nestedByReply[replyIdStr] = [];
            }
            nestedByReply[replyIdStr].push({
                ...nested,
                id: nested._id.toString(),
                authorId: nested.author._id.toString(),
                author: nested.author.name || nested.author.username,
                authorAvatar: nested.author.avatar || '/assets/user.png',
                createdAt: formatDate(nested.createdAt),
                modifiedAt: formatDate(nested.updatedAt),
                likedBy: nested.likedBy ? nested.likedBy.map(id => id.toString()) : []
            });
        });

        // Format replies with nested replies
        thread.replies = replies.map(reply => ({
            ...reply,
            id: reply._id.toString(),
            authorId: reply.author._id.toString(),
            author: reply.author.name || reply.author.username,
            authorAvatar: reply.author.avatar || '/assets/user.png',
            createdAt: formatDate(reply.createdAt),
            modifiedAt: formatDate(reply.updatedAt),
            likedBy: reply.likedBy ? reply.likedBy.map(id => id.toString()) : [],
            nestedReplies: nestedByReply[reply._id.toString()] || []
        }));

        // Format thread author and convert likedBy to strings
        thread.authorId = thread.author._id.toString();
        thread.authorAvatar = thread.author.avatar || '/assets/user.png';
        thread.author = thread.author.name || thread.author.username;
        thread.id = thread._id.toString();
        thread.createdAt = formatDate(thread.createdAt);
        thread.modifiedAt = formatDate(thread.updatedAt);
        thread.likedBy = thread.likedBy ? thread.likedBy.map(id => id.toString()) : [];

        // Update comments count
        thread.comments = replies.length + nestedReplies.length;

        // Set cache control headers to prevent browser caching
        res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
        res.set('Pragma', 'no-cache');
        res.set('Expires', '0');

        res.render('thread-detail', { 
            community, 
            thread 
        });
    } catch (error) {
        console.error('Error loading thread detail:', error);
        res.status(500).send('Error loading thread');
    }
};

// ============= CREATE OPERATIONS (POST) =============

/**
 * Create new discussion thread
 */
export const createThread = async (req, res) => {
    const communityId = req.params.communityId;
    const { title, content } = req.body;

    // Validate required fields
    if (!title || !content) {
        return res.status(400).json({ error: 'Title and content are required' });
    }

    // Find the community
    const community = communities.find(c => c.id === communityId);
    if (!community) {
        return res.status(404).json({ error: 'Community not found' });
    }

    try {
        let imageUrl = null;

        // Only upload to Cloudinary if a file was provided
        if (req.file) {
            const result = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    {
                        folder: "forum/threads",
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

        // Create new thread object
        const newThread = await Thread.create({
            communityId: communityId,
            title: title,
            author: req.session.user._id,
            content: content,
            image: imageUrl,
            views: 0,
            likes: 0,
            comments: 0
        });

        // Redirect to the new thread
        res.redirect(`/forum/discussion/${communityId}/thread/${newThread._id}`);
    } catch (error) {
        console.error('Error creating thread:', error);
        res.status(500).json({ error: 'Error creating thread' });
    }
};

/**
 * Create reply to a thread
 */
export const createReply = async (req, res) => {
    const communityId = req.params.communityId;
    const threadId = req.params.threadId;
    const { content } = req.body;

    // Validate required fields
    if (!content) {
        return res.status(400).json({ error: 'Content is required' });
    }

    try {
        // Find the thread
        const thread = await Thread.findOne({ 
            _id: threadId, 
            communityId: communityId,
            isDeleted: { $ne: true }
        });
        
        if (!thread) {
            return res.status(404).json({ error: 'Thread not found' });
        }

        let imageUrl = null;

        // Only upload to Cloudinary if a file was provided
        if (req.file) {
            const result = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    {
                        folder: "forum/replies",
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

        // Create new reply object
        await Reply.create({
            threadId: threadId,
            author: req.session.user._id,
            content: content,
            image: imageUrl,
            likes: 0
        });

        // Update thread's comment count
        const replyCount = await Reply.countDocuments({ threadId, isDeleted: { $ne: true } });
        const nestedCount = await NestedReply.countDocuments({ 
            replyId: { $in: await Reply.find({ threadId }).select('_id') },
            isDeleted: { $ne: true }
        });
        await Thread.findByIdAndUpdate(threadId, { comments: replyCount + nestedCount });

        // Redirect back to the thread
        res.redirect(`/forum/discussion/${communityId}/thread/${threadId}`);
    } catch (error) {
        console.error('Error creating reply:', error);
        res.status(500).json({ error: 'Error creating reply' });
    }
};

/**
 * Create nested reply (reply to a reply)
 */
export const createNestedReply = async (req, res) => {
    const communityId = req.params.communityId;
    const threadId = req.params.threadId;
    const replyId = req.params.replyId;
    const { content } = req.body;

    // Validate required fields
    if (!content) {
        return res.status(400).json({ error: 'Content is required' });
    }

    try {
        // Find the thread
        const thread = await Thread.findOne({ 
            _id: threadId, 
            communityId: communityId,
            isDeleted: { $ne: true }
        });
        
        if (!thread) {
            return res.status(404).json({ error: 'Thread not found' });
        }

        // Find the parent reply
        const parentReply = await Reply.findOne({ 
            _id: replyId,
            threadId: threadId,
            isDeleted: { $ne: true }
        });
        
        if (!parentReply) {
            return res.status(404).json({ error: 'Parent reply not found' });
        }

        // Upload image to Cloudinary if provided
        let imageUrl = null;
        if (req.file) {
            const result = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    { folder: "forum/nested-replies", resource_type: "image" },
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                ).end(req.file.buffer);
            });
            imageUrl = result.secure_url;
        }

        // Create new nested reply object
        await NestedReply.create({
            replyId: replyId,
            author: req.session.user._id,
            content: content,
            image: imageUrl,
            likes: 0
        });

        // Update thread's comment count
        const replyCount = await Reply.countDocuments({ threadId, isDeleted: { $ne: true } });
        const nestedCount = await NestedReply.countDocuments({ 
            replyId: { $in: await Reply.find({ threadId }).select('_id') },
            isDeleted: { $ne: true }
        });
        await Thread.findByIdAndUpdate(threadId, { comments: replyCount + nestedCount });

        // Redirect back to the thread
        res.redirect(`/forum/discussion/${communityId}/thread/${threadId}`);
    } catch (error) {
        console.error('Error creating nested reply:', error);
        res.status(500).json({ error: 'Error creating nested reply' });
    }
};

// ============= UPDATE OPERATIONS (PUT) =============

/**
 * Edit thread
 */
export const updateThread = async (req, res) => {
    const communityId = req.params.communityId;
    const threadId = req.params.threadId;
    const { title, content } = req.body;

    console.log('Update thread request:', { communityId, threadId, hasFile: !!req.file, title, content });

    try {
        // Build update object
        const updateData = {};
        if (title) updateData.title = title;
        if (content) updateData.content = content;
        
        // Upload new image to Cloudinary if provided
        if (req.file) {
            console.log('Uploading image to Cloudinary...');
            const result = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    { folder: "forum/threads", resource_type: "image" },
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                ).end(req.file.buffer);
            });
            updateData.image = result.secure_url;
            console.log('Image uploaded successfully:', result.secure_url);
        }

        // Find and update the thread
        const thread = await Thread.findOneAndUpdate(
            { _id: threadId, communityId: communityId, isDeleted: { $ne: true } },
            updateData,
            { new: true }
        );

        if (!thread) {
            return res.status(404).json({ error: 'Thread not found' });
        }

        res.json({ success: true });
    } catch (error) {
        console.error('Error updating thread:', error);
        res.status(500).json({ error: 'Error updating thread', details: error.message });
    }
};

/**
 * Edit reply
 */
export const updateReply = async (req, res) => {
    const communityId = req.params.communityId;
    const threadId = req.params.threadId;
    const replyId = req.params.replyId;
    const { content } = req.body;

    console.log('Update reply request:', { communityId, threadId, replyId, hasFile: !!req.file, content });

    try {
        // Build update object
        const updateData = {};
        if (content) updateData.content = content;
        
        // Upload new image to Cloudinary if provided
        if (req.file) {
            console.log('Uploading reply image to Cloudinary...');
            const result = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    { folder: "forum/replies", resource_type: "image" },
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                ).end(req.file.buffer);
            });
            updateData.image = result.secure_url;
            console.log('Reply image uploaded successfully:', result.secure_url);
        }

        // Find and update the reply
        const reply = await Reply.findOneAndUpdate(
            { _id: replyId, threadId: threadId, isDeleted: { $ne: true } },
            updateData,
            { new: true }
        );

        if (!reply) {
            return res.status(404).json({ error: 'Reply not found' });
        }

        res.json({ success: true });
    } catch (error) {
        console.error('Error updating reply:', error);
        res.status(500).json({ error: 'Error updating reply', details: error.message });
    }
};

/**
 * Edit nested reply
 */
export const updateNestedReply = async (req, res) => {
    const communityId = req.params.communityId;
    const threadId = req.params.threadId;
    const replyId = req.params.replyId;
    const nestedId = req.params.nestedId;
    const { content } = req.body;

    console.log('Update nested reply request:', { communityId, threadId, replyId, nestedId, hasFile: !!req.file, content });

    try {
        // Build update object
        const updateData = {};
        if (content) updateData.content = content;
        
        // Upload new image to Cloudinary if provided
        if (req.file) {
            console.log('Uploading nested reply image to Cloudinary...');
            const result = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    { folder: "forum/nested-replies", resource_type: "image" },
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                ).end(req.file.buffer);
            });
            updateData.image = result.secure_url;
            console.log('Nested reply image uploaded successfully:', result.secure_url);
        }

        // Find and update the nested reply
        const nested = await NestedReply.findOneAndUpdate(
            { _id: nestedId, replyId: replyId, isDeleted: { $ne: true } },
            updateData,
            { new: true }
        );

        if (!nested) {
            return res.status(404).json({ error: 'Nested reply not found' });
        }

        res.json({ success: true });
    } catch (error) {
        console.error('Error updating nested reply:', error);
        res.status(500).json({ error: 'Error updating nested reply', details: error.message });
    }
};

// ============= DELETE OPERATIONS (DELETE) =============

/**
 * Soft delete thread
 */
export const deleteThread = async (req, res) => {
    const communityId = req.params.communityId;
    const threadId = req.params.threadId;

    try {
        // Find and soft delete the thread
        const thread = await Thread.findOneAndUpdate(
            { _id: threadId, communityId: communityId },
            { isDeleted: true, deletedAt: new Date() },
            { new: true }
        );

        if (!thread) {
            return res.status(404).json({ error: 'Thread not found' });
        }

        res.json({ success: true });
    } catch (error) {
        console.error('Error deleting thread:', error);
        res.status(500).json({ error: 'Error deleting thread' });
    }
};

/**
 * Soft delete reply
 */
export const deleteReply = async (req, res) => {
    const communityId = req.params.communityId;
    const threadId = req.params.threadId;
    const replyId = req.params.replyId;

    try {
        // Find and soft delete the reply
        const reply = await Reply.findOneAndUpdate(
            { _id: replyId, threadId: threadId },
            { isDeleted: true, deletedAt: new Date() },
            { new: true }
        );

        if (!reply) {
            return res.status(404).json({ error: 'Reply not found' });
        }

        // Update thread's comment count
        const replyCount = await Reply.countDocuments({ threadId, isDeleted: { $ne: true } });
        const nestedCount = await NestedReply.countDocuments({ 
            replyId: { $in: await Reply.find({ threadId }).select('_id') },
            isDeleted: { $ne: true }
        });
        await Thread.findByIdAndUpdate(threadId, { comments: replyCount + nestedCount });

        res.json({ success: true });
    } catch (error) {
        console.error('Error deleting reply:', error);
        res.status(500).json({ error: 'Error deleting reply' });
    }
};

/**
 * Soft delete nested reply
 */
export const deleteNestedReply = async (req, res) => {
    const communityId = req.params.communityId;
    const threadId = req.params.threadId;
    const replyId = req.params.replyId;
    const nestedId = req.params.nestedId;

    try {
        // Find and soft delete the nested reply
        const nested = await NestedReply.findOneAndUpdate(
            { _id: nestedId, replyId: replyId },
            { isDeleted: true, deletedAt: new Date() },
            { new: true }
        );

        if (!nested) {
            return res.status(404).json({ error: 'Nested reply not found' });
        }

        // Update thread's comment count
        const replyCount = await Reply.countDocuments({ threadId, isDeleted: { $ne: true } });
        const nestedCount = await NestedReply.countDocuments({ 
            replyId: { $in: await Reply.find({ threadId }).select('_id') },
            isDeleted: { $ne: true }
        });
        await Thread.findByIdAndUpdate(threadId, { comments: replyCount + nestedCount });

        res.json({ success: true });
    } catch (error) {
        console.error('Error deleting nested reply:', error);
        res.status(500).json({ error: 'Error deleting nested reply' });
    }
};

// ============= LIKE OPERATIONS (PUT) =============

/**
 * Toggle like on thread
 */
export const likeThread = async (req, res) => {
    const { communityId, threadId } = req.params;
    const userId = req.session.user._id;

    try {
        const thread = await Thread.findOne({ _id: threadId, communityId: communityId, isDeleted: { $ne: true } });
        if (!thread) {
            return res.status(404).json({ error: 'Thread not found' });
        }

        // Check if user already liked
        const likedIndex = thread.likedBy.findIndex(id => id.toString() === userId.toString());
        
        if (likedIndex > -1) {
            // Unlike: remove user from likedBy array
            await Thread.findByIdAndUpdate(threadId, {
                $pull: { likedBy: userId },
                $inc: { likes: -1 }
            });
            res.json({ success: true, liked: false, likes: Math.max(0, thread.likes - 1) });
        } else {
            // Like: add user to likedBy array
            await Thread.findByIdAndUpdate(threadId, {
                $addToSet: { likedBy: userId },
                $inc: { likes: 1 }
            });
            res.json({ success: true, liked: true, likes: thread.likes + 1 });
        }
    } catch (error) {
        console.error('Error toggling thread like:', error);
        res.status(500).json({ error: 'Error toggling like' });
    }
};

/**
 * Toggle like on reply
 */
export const likeReply = async (req, res) => {
    const { communityId, threadId, replyId } = req.params;
    const userId = req.session.user._id;

    try {
        const reply = await Reply.findOne({ _id: replyId, threadId: threadId, isDeleted: { $ne: true } });
        if (!reply) {
            return res.status(404).json({ error: 'Reply not found' });
        }

        // Check if user already liked
        const likedIndex = reply.likedBy.findIndex(id => id.toString() === userId.toString());
        
        if (likedIndex > -1) {
            // Unlike: remove user from likedBy array
            await Reply.findByIdAndUpdate(replyId, {
                $pull: { likedBy: userId },
                $inc: { likes: -1 }
            });
            res.json({ success: true, liked: false, likes: Math.max(0, reply.likes - 1) });
        } else {
            // Like: add user to likedBy array
            await Reply.findByIdAndUpdate(replyId, {
                $addToSet: { likedBy: userId },
                $inc: { likes: 1 }
            });
            res.json({ success: true, liked: true, likes: reply.likes + 1 });
        }
    } catch (error) {
        console.error('Error toggling reply like:', error);
        res.status(500).json({ error: 'Error toggling like' });
    }
};

/**
 * Toggle like on nested reply
 */
export const likeNestedReply = async (req, res) => {
    const { communityId, threadId, replyId, nestedId } = req.params;
    const userId = req.session.user._id;

    try {
        const nested = await NestedReply.findOne({ _id: nestedId, replyId: replyId, isDeleted: { $ne: true } });
        if (!nested) {
            return res.status(404).json({ error: 'Nested reply not found' });
        }

        // Check if user already liked
        const likedIndex = nested.likedBy.findIndex(id => id.toString() === userId.toString());
        
        if (likedIndex > -1) {
            // Unlike: remove user from likedBy array
            await NestedReply.findByIdAndUpdate(nestedId, {
                $pull: { likedBy: userId },
                $inc: { likes: -1 }
            });
            res.json({ success: true, liked: false, likes: Math.max(0, nested.likes - 1) });
        } else {
            // Like: add user to likedBy array
            await NestedReply.findByIdAndUpdate(nestedId, {
                $addToSet: { likedBy: userId },
                $inc: { likes: 1 }
            });
            res.json({ success: true, liked: true, likes: nested.likes + 1 });
        }
    } catch (error) {
        console.error('Error toggling nested reply like:', error);
        res.status(500).json({ error: 'Error toggling like' });
    }
};
