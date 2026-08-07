let selectedRating = 0;

// Initialize star rating
document.addEventListener("DOMContentLoaded", function () {
  const initialRatingInput = document.querySelector(
    'input[name="initialRating"]'
  );
  if (initialRatingInput) {
    const initial = parseInt(initialRatingInput.value);
    if (!Number.isNaN(initial)) {
      selectedRating = initial;
    }
  }
  initializeStarRating();
  updateStarDisplay(selectedRating);
});

const sortTitle = document.querySelector(".sort-by span");
let yourReviewCards = [];
let otherReviewCards = [];

document.addEventListener("DOMContentLoaded", () => {
  // Get the two containers
  const userContainers = document.querySelectorAll(".users-comment");

  if (userContainers.length >= 2) {
    // First container is "your reviews"
    yourReviewCards = Array.from(
      userContainers[0].querySelectorAll(".comment-card")
    );
    // Second container is "other reviews"
    otherReviewCards = Array.from(
      userContainers[1].querySelectorAll(".comment-card")
    );
  }
});

function sortComments(type) {
  // Sort both arrays
  const sortFunction = (a, b) => {
    const daysA = parseInt(a.dataset.days);
    const daysB = parseInt(b.dataset.days);
    const ratingA = parseFloat(a.dataset.rating);
    const ratingB = parseFloat(b.dataset.rating);

    if (type === "latest") {
      sortTitle.textContent = "Latest";
      return daysA - daysB;
    } else if (type === "oldest") {
      sortTitle.textContent = "Oldest";
      return daysB - daysA;
    } else if (type === "positive") {
      sortTitle.textContent = "Most Positive";
      return ratingB - ratingA;
    } else if (type === "negative") {
      sortTitle.textContent = "Most Negative";
      return ratingA - ratingB;
    }

    return 0;
  };

  yourReviewCards.sort(sortFunction);
  otherReviewCards.sort(sortFunction);

  // Re-append cards to their respective containers
  const userContainers = document.querySelectorAll(".users-comment");
  if (userContainers.length >= 2) {
    // Re-append your reviews to first container
    yourReviewCards.forEach((card) => userContainers[0].appendChild(card));
    // Re-append other reviews to second container
    otherReviewCards.forEach((card) => userContainers[1].appendChild(card));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".sorting-options button");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // remove active from all buttons
      buttons.forEach((b) => b.classList.remove("active"));
      // add active status to the clicked one
      btn.classList.add("active");
      // get sort type
      const type = btn.dataset.sort;
      console.log("Sorting:", type);
      sortComments(type);
    });
  });

  // Search functionality
  const searchInput = document.getElementById("reviewSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");

  if (searchInput) {
    searchInput.addEventListener("input", function() {
      const searchTerm = this.value.toLowerCase().trim();
      
      if (searchTerm.length > 0) {
        clearBtn.style.display = "block";
        filterReviews(searchTerm);
      } else {
        clearBtn.style.display = "none";
        showAllReviews();
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", function() {
      searchInput.value = "";
      clearBtn.style.display = "none";
      showAllReviews();
    });
  }
});

// Filter reviews based on search term
function filterReviews(searchTerm) {
  const allCards = document.querySelectorAll(".comment-card");
  const resultsCount = document.getElementById("searchResultsCount");
  let visibleCount = 0;
  
  allCards.forEach(card => {
    const title = card.querySelector(".title-comment")?.textContent.toLowerCase() || "";
    const content = card.querySelector(".comment-text")?.textContent.toLowerCase() || "";
    const username = card.querySelector(".username")?.textContent.toLowerCase() || "";
    
    // Check if search term matches title, content, or username
    if (title.includes(searchTerm) || content.includes(searchTerm) || username.includes(searchTerm)) {
      card.style.display = "block";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  // Show results count
  if (resultsCount) {
    resultsCount.style.display = "block";
    resultsCount.textContent = `Found ${visibleCount} review${visibleCount !== 1 ? 's' : ''} matching "${searchTerm}"`;
  }
}

// Show all reviews
function showAllReviews() {
  const allCards = document.querySelectorAll(".comment-card");
  const resultsCount = document.getElementById("searchResultsCount");
  
  allCards.forEach(card => {
    card.style.display = "block";
  });

  // Hide results count
  if (resultsCount) {
    resultsCount.style.display = "none";
  }
}

// Function to initialize star rating
function initializeStarRating() {
  const stars = document.querySelectorAll(".star-rating .star");
  const reviewForm = document.querySelector(".review-form");

  stars.forEach((star) => {
    // Click to set rating
    star.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      selectedRating = parseInt(this.getAttribute("data-value"));
      console.log("Rating selected:", selectedRating);
      updateStarDisplay(selectedRating);
    });

    // Hover to preview rating
    star.addEventListener("mouseenter", function () {
      const hoverRating = parseInt(this.getAttribute("data-value"));
      updateStarDisplay(hoverRating);
    });
  });

  // Reset to selected rating when leaving stars
  const starRatingSection = document.querySelector(".star-rating");
  if (starRatingSection) {
    starRatingSection.addEventListener("mouseleave", function () {
      updateStarDisplay(selectedRating);
    });
  }

  // Handle form submission
  if (reviewForm) {
    reviewForm.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!validateReview()) {
        return false;
      }

      addRatingToForm();
      // Submit the form
      this.submit();
    });
  }
}

// Add rating to form before submission
function addRatingToForm() {
  const reviewForm = document.querySelector(".review-form");
  if (!reviewForm) return;

  // Remove existing rating input if present
  const existingInput = reviewForm.querySelector('input[name="rating"]');
  if (existingInput) {
    existingInput.remove();
  }

  // Create and add new rating input
  if (selectedRating > 0) {
    const ratingInput = document.createElement("input");
    ratingInput.type = "hidden";
    ratingInput.name = "rating";
    ratingInput.value = selectedRating;
    reviewForm.appendChild(ratingInput);
    console.log("Rating added to form:", selectedRating);
  }
}

// Update star display based on rating
function updateStarDisplay(rating) {
  const stars = document.querySelectorAll(".star-rating .star");

  stars.forEach((star, index) => {
    // index is 0-based, rating is 1-5
    // if index < rating, star should be filled
    if (index < rating) {
      star.textContent = "★"; // Filled star
      star.style.color = "#ffc107"; // Gold color
    } else {
      star.textContent = "☆"; // Empty star
      star.style.color = "#ddd"; // Light gray
    }

    // Common styling
    star.style.fontSize = "40px";
    star.style.cursor = "pointer";
    star.style.transition = "color 0.2s ease, transform 0.2s ease";
    star.style.userSelect = "none";
  });
}

// Get the selected rating value
function getSelectedRating() {
  return selectedRating;
}

// Reset rating (useful for form clearing)
function resetRating() {
  selectedRating = 0;
  updateStarDisplay(0);
  console.log("Rating reset to 0");
}

// Validate review form
function validateReview() {
  const title = document.querySelector('input[name="title"]');
  const comment = document.querySelector('textarea[name="comment"]');
  const rating = getSelectedRating();

  // Check rating
  if (rating === 0) {
    alert("Please select a rating (1-5 stars)");
    return false;
  }

  // Check title
  if (!title) {
    alert("Title input not found");
    return false;
  }

  if (title.value.trim() === "") {
    alert("Please enter a review title");
    return false;
  }

  // Check comment
  if (!comment) {
    alert("Comment input not found");
    return false;
  }

  if (comment.value.trim() === "") {
    alert("Please write your review");
    return false;
  }

  return true;
}

// Delete review functionality
document.addEventListener("DOMContentLoaded", function () {
  const deleteButtons = document.querySelectorAll(".delete-review-btn");
  const deleteModal = document.getElementById("deleteConfirmModal");
  const cancelDeleteBtn = document.getElementById("cancelDelete");
  const confirmDeleteBtn = document.getElementById("confirmDelete");

  let currentReviewId = null;
  let currentReviewCard = null;

  deleteButtons.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      currentReviewId = this.getAttribute("data-review-id");
      currentReviewCard = this.closest(".comment-card");

      // Show confirmation modal
      if (deleteModal) {
        deleteModal.style.display = "flex";
      }
    });
  });

  // Cancel delete
  if (cancelDeleteBtn) {
    cancelDeleteBtn.addEventListener("click", function () {
      deleteModal.style.display = "none";
      currentReviewId = null;
      currentReviewCard = null;
    });
  }

  // Close modal when clicking outside
  if (deleteModal) {
    deleteModal.addEventListener("click", function (e) {
      if (e.target === deleteModal) {
        deleteModal.style.display = "none";
        currentReviewId = null;
        currentReviewCard = null;
      }
    });
  }

  // Confirm delete
  if (confirmDeleteBtn) {
    confirmDeleteBtn.addEventListener("click", function () {
      if (!currentReviewId || !currentReviewCard) return;

      // Get product ID from URL
      const productId = window.location.pathname
        .split("/")
        .pop()
        .split("?")[0];

      // Send DELETE request
      fetch(`/rating/item/${productId}/review/${currentReviewId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then((response) => {
          if (response.ok) {
            // Close modal
            deleteModal.style.display = "none";
            
            // Remove the review card with animation
            currentReviewCard.style.transition = "opacity 0.3s ease-out";
            currentReviewCard.style.opacity = "0";
            setTimeout(() => {
              currentReviewCard.remove();
              // Refresh the page to update counts
              location.reload();
            }, 300);
          } else if (response.status === 403) {
            deleteModal.style.display = "none";
            alert("You can only delete your own reviews");
          } else {
            deleteModal.style.display = "none";
            alert("Error deleting review");
          }
        })
        .catch((error) => {
          console.error("Delete error:", error);
          deleteModal.style.display = "none";
          alert("Failed to delete review");
        });
    });
  }
});
