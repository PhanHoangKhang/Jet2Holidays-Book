const ratingBtn = document.querySelector('.ratingBtn')
const reviewForm = document.querySelector('.review')
const backBtn = document.querySelector('.back-btn')

// Only initialize if elements exist (they won't exist in rate mode)
if (ratingBtn && reviewForm && backBtn) {
    // Initialize form visibility
    ratingBtn.style.display = 'block'
    reviewForm.style.display = 'none'

    ratingBtn.addEventListener('click', () => {
        ratingBtn.style.display = 'none'
        reviewForm.style.display = 'block'
    })

    backBtn.addEventListener('click', () => {
        // Clear form before hiding
        clearReviewForm()
        ratingBtn.style.display = 'block'
        reviewForm.style.display = 'none'
    })
}

// Clear form function
function clearReviewForm() {
    // Clear text inputs and textarea
    const titleInput = document.querySelector('input[name="title"]')
    const commentInput = document.querySelector('textarea[name="comment"]')
    
    if (titleInput) titleInput.value = ''
    if (commentInput) commentInput.value = ''
    
    // Reset star rating
    if (typeof resetRating === 'function') {
        resetRating()
    }
}

// Clear form on page load
document.addEventListener('DOMContentLoaded', () => {
    clearReviewForm()
})