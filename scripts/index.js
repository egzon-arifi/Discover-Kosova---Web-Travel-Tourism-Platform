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
