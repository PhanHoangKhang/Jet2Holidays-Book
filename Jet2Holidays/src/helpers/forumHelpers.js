/**
 * Forum Helper Functions
 * Utilities for forum-specific operations
 */

import { getTimeAgo } from './dateHelpers.js';

/**
 * Calculates statistics for a specific community
 * @param {string} communityId - The ID of the community
 * @param {Array} threads - Array of all threads
 * @returns {Object} Object with postsCount and lastActivity
 */
export const calculateCommunityStats = (communityId, threads) => {
    const communityThreads = threads.filter(t => t.communityId === communityId && !t.isDeleted);
    const postsCount = communityThreads.length;
    
    if (postsCount === 0) {
        return { postsCount: 0, lastActivity: 'No activity' };
    }

    // Find the most recent activity (thread creation or last modification)
    let latestDateStr = null;
    let latestDate = null;
    
    communityThreads.forEach(thread => {
        const dateStr = thread.modifiedAt || thread.createdAt;
        const cleaned = dateStr.replace(' at ', ' ').replace(' PM', '').replace(' AM', '');
        const threadDate = new Date(cleaned);
        
        if (!isNaN(threadDate.getTime()) && (!latestDate || threadDate > latestDate)) {
            latestDate = threadDate;
            latestDateStr = dateStr;
        }
    });

    const lastActivity = latestDateStr ? getTimeAgo(latestDateStr) : 'No activity';
    
    return { postsCount, lastActivity };
};

/**
 * Generates a new unique ID for an array of items
 * @param {Array} array - Array of items with id property
 * @returns {number} New unique ID (max ID + 1, or 1 if array is empty)
 */
export const generateNewId = (array) => {
    return array.length > 0 ? Math.max(...array.map(item => item.id)) + 1 : 1;
};
