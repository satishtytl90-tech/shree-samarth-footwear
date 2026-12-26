(function () {
  "use strict";

  function setCurrentYear() {
    document.querySelectorAll(".year").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function openWhatsApp(productName) {
    var message = "Hello, I am interested in " + productName +
      ". Please share the details, available sizes and price.";
    var url = "https://wa.me/919764707673?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function initNavigation() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    var page = path.replace(/\.html$/i, "") || "index";
    document.querySelectorAll("nav a[data-page]").forEach(function (link) {
      if (link.getAttribute("data-page") === page) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function initProductButtons() {
    document.querySelectorAll("[data-product]").forEach(function (button) {
      button.addEventListener("click", function () {
        openWhatsApp(button.getAttribute("data-product") || "Footwear");
      });
    });
  }

  function initFeedbackForm() {
    var form = document.getElementById("feedbackForm");
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var nameEl = document.getElementById("feedbackName");
      var ratingEl = document.getElementById("feedbackRating");
      var messageEl = document.getElementById("feedbackMessage");
      if (!nameEl || !ratingEl || !messageEl) return;

      var name = nameEl.value.trim();
      var rating = ratingEl.value;
      var feedback = messageEl.value.trim();
      if (!name || !rating || !feedback) {
        form.reportValidity();
        return;
      }

      var text = "ग्राहक अभिप्राय - श्री समर्थ फुटवेअर\n" +
        "Name: " + name + "\nRating: " + rating + "\nFeedback: " + feedback;
      window.open("https://wa.me/919764707673?text=" + encodeURIComponent(text),
        "_blank", "noopener,noreferrer");
    });
  }

  function init() {
    setCurrentYear();
    initNavigation();
    initProductButtons();
    initFeedbackForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
