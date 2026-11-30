// 1. Filter projects by category using jQuery.
$(".filter-btn").on("click", function () {
  const selectedCategory = $(this).data("filter");

  $(".filter-btn").removeClass("active");
  $(this).addClass("active");

  $(".project-card").each(function () {
    const projectCategory = $(this).data("category");

    if (selectedCategory === "all" || selectedCategory === projectCategory) {
      $(this).show();
    } else {
      $(this).hide();
    }
  });
});

// 2. Toggle light and dark modes using JavaScript.
document.getElementById("themeButton").addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  this.textContent = document.body.classList.contains("dark-mode")
    ? "Light Mode"
    : "Dark Mode";
});

// 3. Show project details in our simple modal.
$(".details-btn").on("click", function () {
  $("#modalTitle").text($(this).data("title"));
  $("#modalDescription").text($(this).data("description"));
  $("#detailsModal").addClass("show").attr("aria-hidden", "false");
});

// Close modal using the close button.
$("#closeModal").on("click", function () {
  $("#detailsModal").removeClass("show").attr("aria-hidden", "true");
});

// Close modal when clicking the dark area outside the modal box.
$("#detailsModal").on("click", function (event) {
  if (event.target === this) {
    $(this).removeClass("show").attr("aria-hidden", "true");
  }
});

// Close modal using Escape key.
$(document).on("keyup", function (event) {
  if (event.key === "Escape") {
    $("#detailsModal").removeClass("show").attr("aria-hidden", "true");
  }
});

// 4. Real-time validation for the name.
$("#name").on("input", function () {
  $("#nameError").text($(this).val().trim() === "" ? "Name is required." : "");
});

// 5. Real-time validation for the email.
$("#email").on("input", function () {
  const email = $(this).val().trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  $("#emailError").text(valid ? "" : "Enter a valid email.");
});

// 6. Real-time validation for the message.
$("#message").on("input", function () {
  $("#messageError").text($(this).val().trim() === "" ? "Message is required." : "");
});

// 7. Validate all fields when submitting.
$("#contactForm").on("submit", function (event) {
  event.preventDefault();

  const name = $("#name").val().trim();
  const email = $("#email").val().trim();
  const message = $("#message").val().trim();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (name !== "" && validEmail && message !== "") {
    $("#formSuccess").text("Form submitted successfully (demo).");
    $("#nameError, #emailError, #messageError").text("");
    this.reset();
  } else {
    $("#formSuccess").text("");
    if (name === "") $("#nameError").text("Name is required.");
    if (!validEmail) $("#emailError").text("Enter a valid email.");
    if (message === "") $("#messageError").text("Message is required.");
  }
});
