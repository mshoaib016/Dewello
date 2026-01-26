// Wait for the entire page to load
document.addEventListener("DOMContentLoaded", function () {
  // =================================================================
  // 1. DYNAMICALLY LOAD HEADER AND FOOTER
  // =================================================================
  const loadComponent = (placeholderSelector, url, onComplete) => {
    const placeholder = document.querySelector(placeholderSelector);
    if (!placeholder) return;

    fetch(url)
      .then((response) =>
        response.ok ? response.text() : Promise.reject(`Failed to load ${url}`),
      )
      .then((html) => {
        placeholder.innerHTML = html;
        if (onComplete) onComplete();
      })
      .catch((error) => {
        console.error(error);
        placeholder.innerHTML = `<p style="color:red; text-align:center;">Error: ${url} not found. Are you using Live Server?</p>`;
      });
  };

  // Load Header and then run header-specific logic
  loadComponent("#header-placeholder", "header.html", () => {
    // --- Setup Mobile Menu (after header is loaded) ---
    const menuBtn = document.querySelector(".menu-btn");
    const closeBtn = document.querySelector(".close-btn");
    const navMenu = document.querySelector(".nav");
    if (menuBtn && navMenu && closeBtn) {
      menuBtn.addEventListener("click", () => navMenu.classList.add("active"));
      closeBtn.addEventListener("click", () =>
        navMenu.classList.remove("active"),
      );
    }

    // --- Highlight the current page in the navigation ---
    const navLinks = document.querySelectorAll(".nav a");
    const currentPageUrl =
      window.location.pathname.split("/").pop() || "index.html";
    navLinks.forEach((link) => {
      if (link.getAttribute("href") === currentPageUrl) {
        link.classList.add("active");
      }
    });
  });

  // Load Footer
  loadComponent("#footer-placeholder", "footer.html");

  // =================================================================
  // 2. SETUP TESTIMONIAL SLIDER (Only if it exists on the page)
  // =================================================================
  const sliderContainer = document.querySelector(".slider-container");
  if (sliderContainer) {
    const slider = sliderContainer.querySelector(".card-slider");
    const prevBtn = sliderContainer.querySelector(".prev-btn");
    const nextBtn = sliderContainer.querySelector(".next-btn");
    const cards = sliderContainer.querySelectorAll(".testimonial-card");

    let currentIndex = 0;
    const totalCards = cards.length;
    let cardsToShow = 3;

    function updateCardsToShow() {
      if (window.innerWidth <= 768) cardsToShow = 1;
      else if (window.innerWidth <= 992) cardsToShow = 2;
      else cardsToShow = 3;
      updateSliderPosition();
    }

    function updateSliderPosition() {
      const cardGap = parseInt(window.getComputedStyle(slider).gap) || 30;
      const cardWidth = cards[0].offsetWidth;
      const offset = -currentIndex * (cardWidth + cardGap);
      slider.style.transform = `translateX(${offset}px)`;
      updateButtonStates();
    }

    function updateButtonStates() {
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex >= totalCards - cardsToShow;
    }

    nextBtn.addEventListener("click", () => {
      if (currentIndex < totalCards - cardsToShow) {
        currentIndex++;
        updateSliderPosition();
      }
    });

    prevBtn.addEventListener("click", () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateSliderPosition();
      }
    });

    window.addEventListener("resize", updateCardsToShow);
    updateCardsToShow(); // Initial call
  }
});

// =================================================================
// 3. PROPERTY SEARCH FUNCTION (This is now globally available)
// =================================================================
function searchProperty() {
  const location = document.getElementById("location").value;
  const type = document.getElementById("type").value;
  const price = document.getElementById("price").value;

  if (!location || !type || !price) {
    alert("Please select all fields to search.");
    return;
  }

  // You can replace this alert with actual search logic later
  alert(
    `Searching Property:\n\nLocation: ${location}\nType: ${type}\nPrice Range: ${price}`,
  );
}
