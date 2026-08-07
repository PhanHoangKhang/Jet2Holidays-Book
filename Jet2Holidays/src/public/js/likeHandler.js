// Like Handler for Forum Posts
document.addEventListener('DOMContentLoaded', function() {
    
    // Helper function to update like count in the stats section
    function updateLikeCount(button, newCount) {
        // Find the stats section related to this button
        const postActions = button.closest('.post-actions');
        const replyActions = button.closest('.reply-actions');
        const nestedActions = button.closest('.nested-actions');
        
        if (postActions) {
            // Thread like count
            const statsSection = postActions.querySelector('.post-stats span');
            if (statsSection && statsSection.textContent.includes('Likes')) {
                statsSection.textContent = `${newCount} Likes`;
            }
        } else if (replyActions) {
            // Reply like count
            const statsSection = replyActions.querySelector('.reply-stats span');
            if (statsSection && statsSection.textContent.includes('Likes')) {
                statsSection.textContent = `${newCount} Likes`;
            }
        } else if (nestedActions) {
            // Nested reply like count - update the button's own count
            const countSpan = button.querySelector('.like-count');
            if (countSpan) {
                countSpan.textContent = newCount;
            }
        }
    }
    
    // Helper function to handle like button click
    async function handleLike(button, url) {
        // Check if user is logged in
        if (!window.user) {
            // Redirect to login with current URL as returnTo parameter
            const returnTo = encodeURIComponent(window.location.href);
            window.location.href = `/auth/login?returnTo=${returnTo}`;
            return;
        }

        // Disable button during request
        button.disabled = true;

        try {
            const response = await fetch(url, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                const data = await response.json();
                
                // Update button text
                const likeTextSpan = button.querySelector('.like-text');
                if (likeTextSpan) {
                    likeTextSpan.textContent = data.liked ? 'Liked' : 'Like';
                }
                
                // Toggle liked class
                if (data.liked) {
                    button.classList.add('liked');
                } else {
                    button.classList.remove('liked');
                }
                
                // Update like count in stats section immediately
                updateLikeCount(button, data.likes);
            } else {
                console.error('Failed to toggle like');
            }
        } catch (error) {
            console.error('Error toggling like:', error);
        } finally {
            // Re-enable button
            button.disabled = false;
        }
    }

    // Get current path info
    const path = window.location.pathname;
    const pathParts = path.split('/');
    const communityId = pathParts[3];
    const threadId = pathParts[5];

    // Thread like button
    const threadLikeBtn = document.querySelector('.thread-content .like-btn');
    if (threadLikeBtn && !threadLikeBtn.dataset.likeHandlerAttached) {
        threadLikeBtn.dataset.likeHandlerAttached = 'true';
        threadLikeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const url = `/forum/discussion/${communityId}/thread/${threadId}/like`;
            handleLike(this, url);
        });
    }

    // Reply like buttons
    const replyLikeBtns = document.querySelectorAll('.reply .like-btn');
    replyLikeBtns.forEach(button => {
        if (!button.dataset.likeHandlerAttached) {
            button.dataset.likeHandlerAttached = 'true';
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const replyElement = this.closest('.reply');
                const replyId = replyElement.dataset.replyId;
                const url = `/forum/discussion/${communityId}/thread/${threadId}/reply/${replyId}/like`;
                handleLike(this, url);
            });
        }
    });

    // Nested reply like buttons
    const nestedLikeBtns = document.querySelectorAll('.nested-reply .like-btn-small');
    nestedLikeBtns.forEach(button => {
        if (!button.dataset.likeHandlerAttached) {
            button.dataset.likeHandlerAttached = 'true';
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const nestedElement = this.closest('.nested-reply');
                const nestedId = nestedElement.dataset.nestedId;
                const replyElement = nestedElement.closest('.reply');
                const replyId = replyElement.dataset.replyId;
                const url = `/forum/discussion/${communityId}/thread/${threadId}/reply/${replyId}/nested/${nestedId}/like`;
                handleLike(this, url);
            });
        }
    });
});
