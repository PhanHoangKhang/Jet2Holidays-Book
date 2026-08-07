/**
 * Date Helper Functions
 * Utilities for formatting and parsing dates in the forum system
 */

/**
 * Converts a date string to a human-readable "time ago" format
 * @param {string} dateStr - Date string in format "November 12, 2025 at 14:26 PM"
 * @returns {string} Human-readable time ago (e.g., "5m ago", "2h ago", "Yesterday")
 */
export const getTimeAgo = (dateStr) => {
    // Parse date string format: "November 12, 2025 at 14:26 PM"
    const cleaned = dateStr.replace(' at ', ' ').replace(' PM', '').replace(' AM', '');
    const date = new Date(cleaned);
    
    // Check if date is valid
    if (isNaN(date.getTime())) {
        return 'Unknown';
    }
    
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 30) return `${diffDays} days ago`;
    
    // Return date in format like "29-10-2025"
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
};

/**
 * Parses a date string and returns a Date object
 * @param {string} dateStr - Date string in format "November 12, 2025 at 14:26 PM"
 * @returns {Date} JavaScript Date object
 */
export const parseDate = (dateStr) => {
    // Remove "at" and clean up the string
    const cleaned = dateStr.replace(' at ', ' ').replace(' PM', '').replace(' AM', '');
    return new Date(cleaned);
};

/**
 * Generates a formatted timestamp string for the current moment
 * @returns {string} Timestamp in format "November 12, 2025 at 14:26 PM"
 */
export const formatTimestamp = () => {
    const now = new Date();
    const month = now.toLocaleString('en-US', { month: 'long' });
    const day = now.getDate();
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
    return `${month} ${day}, ${year} at ${hours}:${minutes} ${ampm}`;
};
