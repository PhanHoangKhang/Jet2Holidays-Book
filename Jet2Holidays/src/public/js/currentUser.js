// Simple user tracking using localStorage for demo purposes
const currentUser = {
    get: () => {
        return localStorage.getItem('currentUser') || 'Guest';
    },
    set: (username) => {
        localStorage.setItem('currentUser', username);
    },
    isOwner: (authorName) => {
        const current = currentUser.get();
        return current.trim().toLowerCase() === authorName.trim().toLowerCase();
    }
};

// Capture username from forms
document.addEventListener('DOMContentLoaded', () => {
    // Listen for form submissions to capture the current user
    const discussionForm = document.querySelector('.discussion-form');
    if (discussionForm) {
        discussionForm.addEventListener('submit', (e) => {
            const authorInput = discussionForm.querySelector('input[name="author"]');
            if (authorInput && authorInput.value) {
                currentUser.set(authorInput.value);
            }
        });
    }

    // Listen for reply form submissions
    const replyForm = document.getElementById('replyForm');
    if (replyForm) {
        replyForm.addEventListener('submit', (e) => {
            const authorInput = replyForm.querySelector('input[name="author"]');
            if (authorInput && authorInput.value) {
                currentUser.set(authorInput.value);
            }
        });
    }

    // Listen for nested reply form submissions
    const nestedReplyForm = document.getElementById('nestedReplyForm');
    if (nestedReplyForm) {
        nestedReplyForm.addEventListener('submit', (e) => {
            const authorInput = nestedReplyForm.querySelector('input[name="author"]');
            if (authorInput && authorInput.value) {
                currentUser.set(authorInput.value);
            }
        });
    }
});
