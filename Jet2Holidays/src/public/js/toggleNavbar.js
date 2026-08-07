const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('nav');

let isOpen = false;

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');

  if (!isOpen) {
    // Open the menu
    nav.classList.remove('hide');
    nav.classList.add('show');
    isOpen = true;

  } else {
    // Close the menu
    nav.classList.remove('show');
    nav.classList.add('hide');
    isOpen = false
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const userDropdown = document.querySelector(".user-dropdown");
  if (!userDropdown) return;

  userDropdown.addEventListener("click", (e) => {
    e.stopPropagation();
    userDropdown.classList.toggle("show");
  });

  document.addEventListener("click", (e) => {
    if (!userDropdown.contains(e.target)) {
      userDropdown.classList.remove("show");
    }
  });
});
