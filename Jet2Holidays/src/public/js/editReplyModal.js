// Edit Reply Modal functionality
function openEditReplyModal(replyId) {
    // Close any existing modals first
    closeEditReplyModal();
    
    // Get current reply data
    const replyElement = document.querySelector(`[data-reply-id="${replyId}"]`);
    const contentParagraph = replyElement.querySelector('.reply-content > p');
    const content = contentParagraph ? contentParagraph.textContent.trim() : '';
    const currentImage = replyElement.querySelector('.reply-image');

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal edit-modal';
    modal.id = 'editReplyModalInstance';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeEditReplyModal()">&times;</span>
            <h2>Edit Reply</h2>
            <form id="editReplyForm" enctype="multipart/form-data">
                <div class="form-group">
                    <label for="editReplyContent">Content</label>
                    <textarea id="editReplyContent" name="content" rows="6" required>${content}</textarea>
                </div>
                <div class="form-group">
                    <label for="editReplyImage">Change Image (Optional)</label>
                    <input type="file" id="editReplyImage" name="image" accept="image/*">
                    ${currentImage ? '<small>Leave empty to keep current image</small>' : '<small>Upload an image if desired</small>'}
                </div>
                <div class="form-actions">
                    <button type="button" class="cancel-btn" onclick="closeEditReplyModal()">Cancel</button>
                    <button type="submit" class="submit-btn">Save Changes</button>
                </div>
            </form>
        </div>
    `;
    document.body.appendChild(modal);

    // Handle form submission
    document.getElementById('editReplyForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const path = window.location.pathname;
        const parts = path.split('/');
        const communityId = parts[3];
        const threadId = parts[5];

        const formData = new FormData();
        formData.append('content', document.getElementById('editReplyContent').value);
        
        const imageFile = document.getElementById('editReplyImage').files[0];
        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            const response = await fetch(`/forum/discussion/${communityId}/thread/${threadId}/reply/${replyId}`, {
                method: 'PUT',
                body: formData
            });

            if (response.ok) {
                window.location.reload();
            } else {
                const errorData = await response.json();
                console.error('Update error:', errorData);
                alert(`Failed to update reply: ${errorData.details || errorData.error || 'Unknown error'}`);
            }
        } catch (error) {
            console.error('Error:', error);
            alert(`Failed to update reply: ${error.message}`);
        }
    });

    // Show modal
    setTimeout(() => modal.classList.add('show'), 10);
    document.body.style.overflow = 'hidden'; // Prevent background scroll
}

function openEditNestedReplyModal(replyId, nestedId) {
    // Close any existing modals first
    closeEditReplyModal();
    
    // Get the parent reply first, then find the nested reply within it
    const parentReply = document.querySelector(`[data-reply-id="${replyId}"]`);
    if (!parentReply) {
        console.error('Could not find parent reply with ID:', replyId);
        return;
    }
    
    // Now find the nested reply within the parent reply
    const nestedElement = parentReply.querySelector(`[data-nested-id="${nestedId}"]`);
    
    if (!nestedElement) {
        console.error('Could not find nested reply with ID:', nestedId, 'within parent reply:', replyId);
        return;
    }
    
    // Get only the direct paragraph, not any nested elements
    const contentParagraph = nestedElement.querySelector('.nested-reply-content > p');
    const content = contentParagraph ? contentParagraph.textContent.trim() : '';
    const currentImage = nestedElement.querySelector('.nested-reply-image');

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal edit-modal';
    modal.id = 'editNestedReplyModalInstance';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeEditReplyModal()">&times;</span>
            <h2>Edit Comment</h2>
            <form id="editNestedReplyForm" enctype="multipart/form-data">
                <div class="form-group">
                    <label for="editNestedContent">Content</label>
                    <textarea id="editNestedContent" name="content" rows="6" required>${content}</textarea>
                </div>
                <div class="form-group">
                    <label for="editNestedImage">Change Image (Optional)</label>
                    <input type="file" id="editNestedImage" name="image" accept="image/*">
                    ${currentImage ? '<small>Leave empty to keep current image</small>' : '<small>Upload an image if desired</small>'}
                </div>
                <div class="form-actions">
                    <button type="button" class="cancel-btn" onclick="closeEditReplyModal()">Cancel</button>
                    <button type="submit" class="submit-btn">Save Changes</button>
                </div>
            </form>
        </div>
    `;
    document.body.appendChild(modal);

    // Handle form submission
    document.getElementById('editNestedReplyForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const path = window.location.pathname;
        const parts = path.split('/');
        const communityId = parts[3];
        const threadId = parts[5];

        const formData = new FormData();
        formData.append('content', document.getElementById('editNestedContent').value);
        
        const imageFile = document.getElementById('editNestedImage').files[0];
        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            const response = await fetch(`/forum/discussion/${communityId}/thread/${threadId}/reply/${replyId}/nested/${nestedId}`, {
                method: 'PUT',
                body: formData
            });

            if (response.ok) {
                window.location.reload();
            } else {
                const errorData = await response.json();
                console.error('Update error:', errorData);
                alert(`Failed to update comment: ${errorData.details || errorData.error || 'Unknown error'}`);
            }
        } catch (error) {
            console.error('Error:', error);
            alert(`Failed to update comment: ${error.message}`);
        }
    });

    // Show modal
    setTimeout(() => modal.classList.add('show'), 10);
    document.body.style.overflow = 'hidden'; // Prevent background scroll
}

function closeEditReplyModal() {
    // Remove ALL edit modals
    const modals = document.querySelectorAll('.modal.edit-modal');
    modals.forEach(modal => modal.remove());
    
    // Restore body scroll
    document.body.style.overflow = 'auto';
}
