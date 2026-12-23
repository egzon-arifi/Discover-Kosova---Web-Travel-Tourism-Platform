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
