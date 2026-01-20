function searchProperty() {
  const location = document.getElementById("location").value;
  const type = document.getElementById("type").value;
  const price = document.getElementById("price").value;

  if (!location || !type || !price) {
    alert("Please select all fields");
    return;
  }

  alert(
    `Searching Property:\n\nLocation: ${location}\nType: ${type}\nPrice: ${price}`,
  );
}
// script.js
document.addEventListener("DOMContentLoaded", function () {
  const slider = document.querySelector(".card-slider");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");
  const cards = document.querySelectorAll(".testimonial-card");

  let currentIndex = 0;
  const totalCards = cards.length;
  let cardsToShow = 3;

  // Function to update cardsToShow based on window width
  function updateCardsToShow() {
    if (window.innerWidth <= 768) {
      cardsToShow = 1;
    } else if (window.innerWidth <= 992) {
      cardsToShow = 2;
    } else {
      cardsToShow = 3;
    }
    updateSliderPosition(); // Recalculate position on resize
  }

  // Function to update the slider's position
  function updateSliderPosition() {
    const card = cards[0];
    const cardMarginRight = parseInt(window.getComputedStyle(slider).gap) || 30;
    const cardWidth = card.offsetWidth;
    const offset = -currentIndex * (cardWidth + cardMarginRight);
    slider.style.transform = `translateX(${offset}px)`;
    updateButtonStates();
  }

  // Function to enable/disable navigation buttons
  function updateButtonStates() {
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= totalCards - cardsToShow;
  }

  // Event listener for the "next" button
  nextBtn.addEventListener("click", () => {
    if (currentIndex < totalCards - cardsToShow) {
      currentIndex++;
      updateSliderPosition();
    }
  });

  // Event listener for the "previous" button
  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateSliderPosition();
    }
  });

  // Initial setup
  window.addEventListener("resize", updateCardsToShow);
  updateCardsToShow(); // Set initial state
});
// Elements select kar rahe hain
const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".close-btn");
const navMenu = document.querySelector(".nav");

// Menu kholne ka function
menuBtn.addEventListener("click", () => {
  navMenu.classList.add("active");
});

// Menu band karne ka function
closeBtn.addEventListener("click", () => {
  navMenu.classList.remove("active");
});

// Agar user menu ke bahar click kare tab bhi band ho jaye (Optional)
document.addEventListener("click", (e) => {
  if (!navMenu.contains(e.target) && !menuBtn.contains(e.target)) {
    navMenu.classList.remove("active");
  }
});
