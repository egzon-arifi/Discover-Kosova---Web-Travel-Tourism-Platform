$(document).ready(function () {
  $(".faq-question").on("click", function () {
    $(this).next(".faq-answer").slideToggle(200);
  });

  $(".btn-toggle-details").on("click", function () {
    const $btn = $(this);
    const $details = $btn.next(".extra-details");

    if ($details.is(":hidden")) {
      $details.removeAttr("hidden").hide().slideDown(200);
      $btn.text("Show less");
    } else {
      $details.slideUp(200, function () {
        $details.attr("hidden", true);
      });
      $btn.text("Show more");
    }
  });

  $(".btn-select-tour").on("click", function () {
    const tourName = $(this).data("tour");
    $("tbody tr").removeClass("highlighted-row");
    $(this).closest("tr").addClass("highlighted-row");

    $("#feedback-text").text(`Selected tour: ${tourName}. Check the practical info below before booking!`);
    $("#feedback-banner").removeAttr("hidden").hide().fadeIn(200);
  });

  $("#close-banner").on("click", function () {
    $("#feedback-banner").fadeOut(200, function () {
      $(this).attr("hidden", true);
    });
  });
});