
$(document).ready(function () {


  var MAX_DAYS = 30; 
  var trip = { name: "", start: "", end: "", stops: [] };

  var view = "days"; 

  var saved = localStorage.getItem("tripPlan");
  if (saved !== null) {
    trip = JSON.parse(saved);
  }

  function saveTrip() {
    localStorage.setItem("tripPlan", JSON.stringify(trip));
  }

  function showMessage(selector, text, type) {
    $(selector).text(text).removeClass("error ok").addClass(type);
  }

  function countDays() {
    if (trip.start === "" || trip.end === "") {
      return 0;
    }
    var startDate = new Date(trip.start + "T00:00:00");
    var endDate = new Date(trip.end + "T00:00:00");
    if (endDate < startDate) {
      return 0;
    }
    var milliseconds = endDate - startDate;
    return Math.round(milliseconds / 86400000) + 1; 
  }

  function validDays() {
    var days = countDays();
    if (days > MAX_DAYS) {
      return 0;
    }
    return days;
  }

  function dateProblem() {
    if (trip.start === "" || trip.end === "") {
      return "";
    }
    var days = countDays();
    if (days === 0) {
      return "Your leaving date must be on or after your arrival date.";
    }
    if (days > MAX_DAYS) {
      return "Trips can be up to " + MAX_DAYS + " days long.";
    }
    return "";
  }

  function dayLabel(i) {
    var date = new Date(trip.start + "T00:00:00");
    date.setDate(date.getDate() + i); 
    return date.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  }

  function fillDaySelect() {
    var days = validDays();
    var $select = $("#stop-day");
    $select.empty();

    if (days === 0) {
      $select.append("<option value=''>Set your dates first</option>");
      $select.prop("disabled", true);
      return;
    }

    for (var i = 0; i < days; i++) {
      var $option = $("<option>");
      $option.val(i);
      $option.text("Day " + (i + 1) + " - " + dayLabel(i));
      $select.append($option);
    }
    $select.prop("disabled", false);
  }

  function makeStop(index, cssClass, showDay) {
    var stop = trip.stops[index];

    var $item = $("<li>").addClass(cssClass);
    var $main = $("<div>").addClass("stop-main");

    $main.append($("<p>").addClass("stop-title").text(stop.place));

    var $meta = $("<p>").addClass("stop-meta");
    if (showDay) {
      $meta.append($("<span>").text(dayLabel(stop.day)));
    }
    if (stop.time !== "") {
      $meta.append($("<span>").addClass("stop-time").text(stop.time));
    }
    $meta.append($("<span>").addClass("tag tag-" + stop.category).text(stop.category));
    $main.append($meta);

    if (stop.note !== "") {
      $main.append($("<p>").addClass("stop-note").text(stop.note));
    }

    var $removeButton = $("<button>")
      .attr("type", "button")
      .attr("data-index", index)
      .attr("aria-label", "Remove " + stop.place)
      .addClass("icon-btn remove")
      .text("Remove");
    var $actions = $("<div>").addClass("stop-actions").append($removeButton);

    $item.append($main);
    $item.append($actions);
    return $item;
  }

  function drawDayView(days) {
    for (var i = 0; i < days; i++) {
      var $card = $("<section>").addClass("day-card");

      var $header = $("<header>");
      $header.append($("<h3>").text("Day " + (i + 1)));
      $header.append($("<span>").addClass("day-date").text(dayLabel(i)));
      $card.append($header);

      var $list = $("<ul>").addClass("stops");
      var stopsToday = 0;
      for (var j = 0; j < trip.stops.length; j++) {
        if (trip.stops[j].day === i) {
          $list.append(makeStop(j, "stop", false));
          stopsToday++;
        }
      }

      if (stopsToday === 0) {
        $card.append($("<p>").addClass("day-empty").text("Nothing planned yet. Add a stop for this day."));
      } else {
        $card.append($list);
      }

      $("#itinerary").append($card);
    }
  }

  function drawStopView(days) {
    if (trip.stops.length === 0) {
      $("#itinerary").append($("<p>").addClass("empty-state").text("No stops yet. Use the form to add your first stop."));
      return;
    }

    var $list = $("<ol>").addClass("flat-list");
    for (var i = 0; i < days; i++) {
      for (var j = 0; j < trip.stops.length; j++) {
        if (trip.stops[j].day === i) {
          $list.append(makeStop(j, "stop-card", true));
        }
      }
    }
    $("#itinerary").append($list);
  }

  function drawItinerary() {
    var days = validDays();
    $("#itinerary").empty();

    if (days === 0) {
      $("#itinerary").append($("<p>").addClass("empty-state").text("Choose your arrival and leaving dates to see your days."));
      $("#trip-summary").text("Pick your dates to start planning.");
      return;
    }

    var summary = days + (days === 1 ? " day, " : " days, ") + trip.stops.length + (trip.stops.length === 1 ? " stop" : " stops");
    if (trip.name !== "") {
      summary = trip.name + ": " + summary;
    }
    $("#trip-summary").text(summary);

    if (view === "days") {
      drawDayView(days);
    } else {
      drawStopView(days);
    }
  }

  $("#trip-name").on("input", function () {
    trip.name = $(this).val().trim();
    saveTrip();
    drawItinerary();
  });

  $("#trip-start, #trip-end").on("change", function () {
    trip.start = $("#trip-start").val();
    trip.end = $("#trip-end").val();
    $("#trip-end").attr("min", trip.start); 

    showMessage("#date-message", dateProblem(), "error");

    var days = validDays();
    if (days > 0) {
      for (var i = 0; i < trip.stops.length; i++) {
        if (trip.stops[i].day > days - 1) {
          trip.stops[i].day = days - 1;
        }
      }
    }

    saveTrip();
    fillDaySelect();
    drawItinerary();
  });

  $("#stop-place").on("change", function () {
    if ($(this).val() === "__custom__") {
      $("#custom-place-wrap").prop("hidden", false);
    } else {
      $("#custom-place-wrap").prop("hidden", true);
    }
  });

  $("#stop-form").on("submit", function (event) {
    event.preventDefault(); 
    if (validDays() === 0) {
      showMessage("#stop-message", "Set your dates first.", "error");
      return;
    }

    var place = $("#stop-place").val();
    var category = $("#stop-place option:selected").data("category");

    if (place === "__custom__") {
      place = $("#stop-custom").val().trim();
      if (place === "") {
        showMessage("#stop-message", "Enter a name for your stop.", "error");
        return;
      }
    }

    var newStop = {
      day: Number($("#stop-day").val()),
      place: place,
      category: category,
      time: $("#stop-time").val(),
      note: $("#stop-note").val().trim(),
    };

    trip.stops.push(newStop);
    saveTrip();
    drawItinerary();

    $("#stop-custom").val("");
    $("#stop-time").val("");
    $("#stop-note").val("");
    showMessage("#stop-message", "Added " + place + ".", "ok");
  });

  $("#itinerary").on("click", ".remove", function () {
    var index = $(this).data("index");
    trip.stops.splice(index, 1); // remove 1 item at that position
    saveTrip();
    drawItinerary();
  });

  $(".btn-toggle").on("click", function () {
    view = $(this).data("view");
    $(".btn-toggle").attr("aria-pressed", "false");
    $(this).attr("aria-pressed", "true");
    drawItinerary();
  });

  $("#print-btn").on("click", function () {
    window.print();
  });

  $("#clear-btn").on("click", function () {
    if (confirm("Clear your trip name, dates and all stops?")) {
      trip = { name: "", start: "", end: "", stops: [] };
      localStorage.removeItem("tripPlan");
      $("#trip-name, #trip-start, #trip-end").val("");
      $("#trip-end").removeAttr("min");
      showMessage("#date-message", "", "");
      showMessage("#stop-message", "", "");
      fillDaySelect();
      drawItinerary();
      showMessage("#action-message", "Plan cleared.", "ok");
    }
  });


  $("#trip-name").val(trip.name);
  $("#trip-start").val(trip.start);
  $("#trip-end").val(trip.end);
  if (trip.start !== "") {
    $("#trip-end").attr("min", trip.start);
  }
  showMessage("#date-message", dateProblem(), "error");
  fillDaySelect();
  drawItinerary();
});