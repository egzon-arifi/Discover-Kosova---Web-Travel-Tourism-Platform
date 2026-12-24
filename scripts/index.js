const filterButtons = document.querySelectorAll(".filter-button");
const destinationCards = document.querySelectorAll(".featured-article");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.category;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    destinationCards.forEach((card) => {
      const cardCategory = card.dataset.category;
      const shouldShow =
        selectedCategory === "all" || cardCategory === selectedCategory;
      card.parentElement.hidden = !shouldShow;
    });
  });
});

$(function () {
  $(".accordion-trigger").on("click", function () {
    const $trigger = $(this);
    const $panel = $trigger.next(".accordion-panel");
    const isExpanded = $trigger.attr("aria-expanded") === "true";

    $(".accordion-trigger")
      .not($trigger)
      .removeClass("active")
      .attr("aria-expanded", "false")
      .find(".accordion-icon")
      .text("+");
    $(".accordion-panel").not($panel).slideUp(250);

    $trigger.toggleClass("active", !isExpanded);
    $trigger.attr("aria-expanded", String(!isExpanded));
    $trigger.find(".accordion-icon").text(isExpanded ? "+" : "−");
    $panel.slideToggle(250);
  });
});

const emailbox = document.getElementById("emailinput");
const form = document.getElementById("email-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(emailbox.value.trim())) {
    let conf = confirm(`Is this the correct email? : ${emailbox.value.trim()}`);
    let emailvalue;
    conf
      ? (emailvalue = emailbox.value.trim())
      : console.log("Please try again.");
    if (conf) {
      localStorage.setItem("email", emailvalue);
      alert(`${emailvalue} has successfully been registered to our newsletter`);
    }
  } else {
    alert("Please enter a valid email");
  }
});
