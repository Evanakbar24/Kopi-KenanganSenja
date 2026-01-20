// Toggle class active untuk humberger menu
const navbarNav = document.querySelector(".navbar-nav");
document.querySelector("#hamburger-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

// toggle class active untuk icon search dan icon shopping
const searchForm = document.querySelector(".search-form");
const searchBox = document.querySelector("#search-box");
const searchShop = document.querySelector(".shopping-cart");

document.querySelector("#search-button").onclick = (e) => {
  searchForm.classList.toggle("active");
  searchBox.focus();
  e.preventDefault();
};

// SUDAH BENAR: id="shopping-cart-button"
document.querySelector("#shopping-cart").onclick = (e) => {
  searchShop.classList.toggle("active");
  e.preventDefault();
};

// Close Cart Button
document.addEventListener("DOMContentLoaded", function () {
  const closeCartBtn = document.getElementById("close-cart");
  const shoppingCart = document.querySelector(".shopping-cart");

  if (closeCartBtn) {
    closeCartBtn.addEventListener("click", function () {
      shoppingCart.classList.remove("active");
    });
  }

  // Refresh feather icons
  if (typeof feather !== "undefined") {
    feather.replace();
  }
});

// class untuk klik di luar element
const hamburger = document.querySelector("#hamburger-menu");
const searchButton = document.querySelector("#search-button");
const shoppingCartButton = document.querySelector("#shopping-cart");

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }

  if (!searchButton.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove("active");
  }

  if (!shoppingCartButton.contains(e.target) && !searchShop.contains(e.target)) {
    searchShop.classList.remove("active");
  }
});

// Modal Box
const itemDetailModal = document.querySelector("#item-detail-modal");
const itemDetailButton = document.querySelectorAll(".item-detail-button");

itemDetailButton.forEach((btn) => {
  btn.onclick = (e) => {
    itemDetailModal.style.display = "flex";
    e.preventDefault();
  };
});

// click tombol close
document.querySelector(".modal .close-icon").onclick = (e) => {
  itemDetailModal.style.display = "none";
  e.preventDefault();
};

// klik di luar modal
window.onclick = (e) => {
  if (e.target === itemDetailModal) {
    itemDetailModal.style.display = "none";
  }
};

// FAQ Accordion
document.addEventListener("DOMContentLoaded", function () {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      // Toggle active class
      const isActive = item.classList.contains("active");

      // Close all FAQ items
      faqItems.forEach((faqItem) => {
        faqItem.classList.remove("active");
      });

      // If it wasn't active, open it
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });

  // Feather icons refresh for FAQ
  if (typeof feather !== "undefined") {
    feather.replace();
  }
});

// Handle Checkout Form
document.addEventListener("DOMContentLoaded", () => {
  const checkoutForm = document.getElementById("checkoutForm");

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const formData = new FormData(e.target);
      const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        address: formData.get("address"),
        notes: formData.get("notes") || "",
      };

      // Panggil fungsi checkout di Alpine store
      if (window.Alpine && Alpine.store("cart")) {
        Alpine.store("cart").checkout(data);
        e.target.reset(); // Reset form
      }
    });
  }
});
