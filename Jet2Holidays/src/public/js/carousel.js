/**
 * Carousel Controller
 * Manages slide animations, navigation, and indicators for book carousels
 * Displays 3 books at a time and slides by 1 book per interaction
 */

class Carousel {
  constructor(
    trackSelector,
    prevBtnSelector,
    nextBtnSelector,
    indicatorContainerSelector
  ) {
    this.track = document.querySelector(trackSelector);
    this.prevBtn = document.querySelector(prevBtnSelector);
    this.nextBtn = document.querySelector(nextBtnSelector);
    this.indicatorContainer = document.querySelector(
      indicatorContainerSelector
    );

    this.slides = Array.from(this.track.querySelectorAll(".carousel-slide"));
    this.currentIndex = 0;
    this.autoPlayInterval = null;
    this.itemsPerView = 3;
    this.slideBy = 1;

    if (this.slides.length === 0) return;

    this.init();
  }

  init() {
    this.createIndicators();
    this.updateSlide();

    this.prevBtn.addEventListener("click", () => this.prevSlide());
    this.nextBtn.addEventListener("click", () => this.nextSlide());

    const indicators = this.indicatorContainer.querySelectorAll(".indicator");
    indicators.forEach((indicator, index) => {
      indicator.addEventListener("click", () => this.goToSlide(index));
    });

    this.startAutoPlay();

    this.track.parentElement.addEventListener("mouseenter", () =>
      this.stopAutoPlay()
    );
    this.track.parentElement.addEventListener("mouseleave", () =>
      this.startAutoPlay()
    );
  }

  createIndicators() {
    this.indicatorContainer.innerHTML = "";
    this.slides.forEach((_, index) => {
      const indicator = document.createElement("div");
      indicator.className = `indicator ${index === 0 ? "active" : ""}`;
      this.indicatorContainer.appendChild(indicator);
    });
  }

  updateSlide() {
    // Get the actual width of one slide including gap
    const firstSlide = this.slides[0];
    const slideWithGapWidth = firstSlide.offsetWidth + 40; // 40px gap
    const offset = -this.currentIndex * slideWithGapWidth;

    this.track.style.transform = `translateX(${offset}px)`;

    const indicators = this.indicatorContainer.querySelectorAll(".indicator");
    indicators.forEach((indicator, index) => {
      indicator.classList.toggle("active", index === this.currentIndex);
    });
  }

  nextSlide() {
    const maxIndex = Math.max(0, this.slides.length - this.itemsPerView);
    this.currentIndex = Math.min(this.currentIndex + this.slideBy, maxIndex);
    this.updateSlide();
  }

  prevSlide() {
    this.currentIndex = Math.max(this.currentIndex - this.slideBy, 0);
    this.updateSlide();
  }

  goToSlide(index) {
    const maxIndex = Math.max(0, this.slides.length - this.itemsPerView);
    this.currentIndex = Math.min(index, maxIndex);
    this.updateSlide();
  }

  startAutoPlay() {
    this.autoPlayInterval = setInterval(() => {
      const maxIndex = Math.max(0, this.slides.length - this.itemsPerView);
      if (this.currentIndex >= maxIndex) {
        this.currentIndex = 0;
      } else {
        this.nextSlide();
      }
    }, 5000);
  }

  stopAutoPlay() {
    clearInterval(this.autoPlayInterval);
  }
}

// Initialize carousels on page load
document.addEventListener("DOMContentLoaded", () => {
  new Carousel(
    "#bestSellerTrack",
    "#bestSellerPrev",
    "#bestSellerNext",
    "#bestSellerIndicators"
  );

  new Carousel("#newInTrack", "#newInPrev", "#newInNext", "#newInIndicators");
});
