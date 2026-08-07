// Discussion Form Modal Handler
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('discussionModal');
    const startBtn = document.querySelector('.start-discussion-btn');
    const closeBtn = modal.querySelector('.close-modal');
    const cancelBtn = modal.querySelector('.cancel-btn');
    const form = document.getElementById('discussionForm');

    // Open modal - check authentication first
    if (startBtn) {
        startBtn.addEventListener('click', function() {
            // Check if user is logged in (user object is injected by server)
            if (!window.user) {
                // Redirect to login with current URL as returnTo parameter
                const returnTo = encodeURIComponent(window.location.href);
                window.location.href = `/auth/login?returnTo=${returnTo}`;
                return;
            }
            
            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
            
            // Replace history state to prevent back button from showing modal
            history.replaceState({ modalOpen: true }, '');
        });
    }

    // Close modal function
    function closeModal() {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        form.reset();
        
        // Reset history state
        if (history.state && history.state.modalOpen) {
            history.replaceState(null, '');
        }
    }

    // Close modal on X button
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Close modal on Cancel button
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeModal);
    }

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Image preview functionality
    const imageInput = document.getElementById('discussionImage');
    if (imageInput) {
        imageInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // Create preview if doesn't exist
                let preview = document.getElementById('discussionImagePreview');
                if (!preview) {
                    preview = document.createElement('div');
                    preview.id = 'discussionImagePreview';
                    preview.style.marginTop = '10px';
                    imageInput.parentNode.appendChild(preview);
                }
                
                const reader = new FileReader();
                reader.onload = function(e) {
                    preview.innerHTML = `
                        <img src="${e.target.result}" style="max-width: 200px; max-height: 200px; border-radius: 8px; display: block;">
                        <p style="margin-top: 5px; font-size: 14px;">${file.name}</p>
                    `;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Handle form submission
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();

            const title = document.getElementById('discussionTitle').value;
            const content = document.getElementById('discussionContent').value;
            const imageFile = document.getElementById('discussionImage').files[0];
            
            // Get current community ID from URL
            const currentPath = window.location.pathname;
            const communityMatch = currentPath.match(/\/forum\/discussion\/([^\/]+)/);
            
            if (!communityMatch) {
                alert('Could not determine community ID');
                return;
            }
            
            const communityId = communityMatch[1];
            
            // Prepare form data with file upload support
            const formData = new FormData();
            formData.append('title', title);
            formData.append('content', content);
            if (imageFile) {
                formData.append('image', imageFile);
            }
            
            try {
                const response = await fetch(`/forum/discussion/${communityId}/create`, {
                    method: 'POST',
                    body: formData // Don't set Content-Type header - browser will set it with boundary
                });
                
                if (response.redirected) {
                    // Server sent a redirect, follow it
                    closeModal();
                    window.location.href = response.url;
                } else if (response.ok) {
                    // Success without redirect
                    closeModal();
                    alert('Discussion posted successfully!');
                    window.location.reload();
                } else {
                    const error = await response.json();
                    alert('Error: ' + (error.error || 'Could not create discussion'));
                }
            } catch (error) {
                console.error('Error submitting discussion:', error);
                alert('Error submitting discussion. Please try again.');
            }
        });
    }

    // Close modal on Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });
});
