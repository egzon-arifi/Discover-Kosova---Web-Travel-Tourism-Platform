// Contact form: topic-specific fields and client-side validation.
$(function () {
  const $form = $("#contact-form");
  if (!$form.length) return;

  const form = $form[0];
  const $topic = $("#inquiry-type");
  const $status = $("#form-status");
  const $date = $("#travel-date");
  const $phone = $("#phone");
  const $name = $("#full-name");
  const $message = $("#message");
  const initialStatus = "This is a demo form. No message will be sent.";

  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-");
  $date.attr("min", today);

  function toggleSection(selector, visible) {
    const $section = $(selector);
    $section.prop("hidden", !visible);
    $section.find(":input").prop("disabled", !visible);
  }

  function updateTopic() {
    const topic = $topic.val();
    toggleSection("#trip-details", topic === "trip" || topic === "guide");
    toggleSection("#feedback-details", topic === "feedback");
  }

  function validateFields() {
    const name = $name.val().trim();
    const message = $message.val().trim();
    const phone = $phone.val().trim();
    const digitCount = phone.replace(/\D/g, "").length;
    const phoneOK = !phone || (/^\+?[\d\s().-]+$/.test(phone) &&
      digitCount >= 7 && digitCount <= 15);

    $name[0].setCustomValidity(name ? "" : "Please enter your full name.");
    $message[0].setCustomValidity(message.length >= 10 ? "" :
      "Please enter a message of at least 10 characters.");
    $phone[0].setCustomValidity(phoneOK ? "" :
      "Enter a valid phone number or leave this field blank.");
  }

  $topic.on("change", updateTopic);
  $form.on("input change", "input, select, textarea", function () {
    validateFields();
    $status.text(initialStatus);
  });

  $form.on("submit", function (event) {
    event.preventDefault();
    validateFields();

    if (!form.reportValidity()) {
      $status.text("Please check the highlighted fields and try again.");
      return;
    }

    $status.text("Your message passed validation. This is a demo, so it has not been sent.");
  });

  updateTopic();
  $status.text(initialStatus);
  $form.find("button[type='submit']").prop("disabled", false);
});
