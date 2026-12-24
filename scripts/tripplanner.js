// Trip Planner - beginner version (jQuery)
//
// The idea is simple:
//   1. All the data lives in one object called "trip".
//   2. When the user does something (picks dates, adds a stop, removes a stop),
//      we change "trip", save it, and draw the page again.

$(document).ready(function () {
  // ---------- 1. The data ----------

  var MAX_DAYS = 30; // the longest trip we allow

  // A stop looks like this:
  // { day: 0, place: "Prizren Fortress", category: "culture", time: "09:00", note: "Bring water" }
  // "day: 0" means the first day of the trip, "day: 1" the second day, and so on.
  var trip = { name: "", start: "", end: "", stops: [] };

  var view = "days"; // "days" = day by day, "stops" = one list of all stops

  // ---------- 2. Load the saved plan (if there is one) ----------

  var saved = localStorage.getItem("tripPlan");
  if (saved !== null) {
    trip = JSON.parse(saved);
  }

  // ---------- 3. Small helper functions ----------

  // Save the plan in the browser so it is still there after a refresh
  function saveTrip() {
    localStorage.setItem("tripPlan", JSON.stringify(trip));
  }

  // Show a message under a form. type is "error", "ok" or "" (no color)
  function showMessage(selector, text, type) {
    $(selector).text(text).removeClass("error ok").addClass(type);
  }

  // How many days are between the arrival and leaving date (both included)?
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
    return Math.round(milliseconds / 86400000) + 1; // 86400000 ms = 1 day
  }

  // Number of days we can really use (0 if the dates are missing or wrong)
  function validDays() {
    var days = countDays();
    if (days > MAX_DAYS) {
      return 0;
    }
    return days;
  }

  // Message to show when the dates are wrong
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

  // Text for day number i, for example "Monday, 5 January"
  function dayLabel(i) {
    var date = new Date(trip.start + "T00:00:00");
    date.setDate(date.getDate() + i); // move forward i days
    return date.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  }

  // ---------- 4. Drawing the page ----------

  // Fill the "Day" drop-down in the Add a stop form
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

  // Build one stop (a <li> element) from trip.stops[index]
  function makeStop(index, cssClass, showDay) {
    var stop = trip.stops[index];

    var $item = $("<li>").addClass(cssClass);
    var $main = $("<div>").addClass("stop-main");

    // Use .text() (not .html()) so anything the user types is shown as plain text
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

    // Remove button. data-index tells us which stop it belongs to.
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

  // Draw the "Day by day" view: one card for each day
  function drawDayView(days) {
    for (var i = 0; i < days; i++) {
      var $card = $("<section>").addClass("day-card");

      var $header = $("<header>");
      $header.append($("<h3>").text("Day " + (i + 1)));
      $header.append($("<span>").addClass("day-date").text(dayLabel(i)));
      $card.append($header);

      // Go through all stops and pick the ones that belong to day i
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

  // Draw the "Stop by stop" view: one numbered list of everything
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

  // Draw the whole itinerary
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

  // ---------- 5. Reacting to the user ----------

  // The trip name changes
  $("#trip-name").on("input", function () {
    trip.name = $(this).val().trim();
    saveTrip();
    drawItinerary();
  });

  // An arrival or leaving date changes
  $("#trip-start, #trip-end").on("change", function () {
    trip.start = $("#trip-start").val();
    trip.end = $("#trip-end").val();
    $("#trip-end").attr("min", trip.start); // the leaving date can't be before arrival

    showMessage("#date-message", dateProblem(), "error");

    // If the trip got shorter, move stops from removed days to the last day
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

  // Show the text box when the user picks "Add my own stop"
  $("#stop-place").on("change", function () {
    if ($(this).val() === "__custom__") {
      $("#custom-place-wrap").prop("hidden", false);
    } else {
      $("#custom-place-wrap").prop("hidden", true);
    }
  });

  // The "Add to plan" form is sent
  $("#stop-form").on("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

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

    trip.stops.push(newStop); // add it to the end of the list
    saveTrip();
    drawItinerary();

    // Empty the optional fields, ready for the next stop
    $("#stop-custom").val("");
    $("#stop-time").val("");
    $("#stop-note").val("");
    showMessage("#stop-message", "Added " + place + ".", "ok");
  });

  // A "Remove" button is clicked.
  // The buttons are created by JavaScript later, so we listen on #itinerary.
  $("#itinerary").on("click", ".remove", function () {
    var index = $(this).data("index");
    trip.stops.splice(index, 1); // remove 1 item at that position
    saveTrip();
    drawItinerary();
  });

  // Day by day / Stop by stop buttons
  $(".btn-toggle").on("click", function () {
    view = $(this).data("view");
    $(".btn-toggle").attr("aria-pressed", "false");
    $(this).attr("aria-pressed", "true");
    drawItinerary();
  });

  // Print button
  $("#print-btn").on("click", function () {
    window.print();
  });

  // Clear plan button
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

  // ---------- 6. Start: show the saved plan ----------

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