(function () {
  "use strict";

  var body = document.body;
  var form = document.querySelector("form");
  var button = form.querySelector("button");
  var label = button.querySelector("span");
  var fields = form.querySelectorAll(".field");

  /* 1. Entrance: logo, card, then each field in turn, then the button */
  fields.forEach(function (f, i) { f.style.setProperty("--i", i); });
  body.classList.add("pre");
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      body.classList.remove("pre");
      body.classList.add("loaded");
    });
  });
  setTimeout(function () { body.classList.add("settled"); }, 1800);

  /* 2. Validation rules */
  var rules = {
    name: function (v) {
      return v.trim().length >= 2 ? "" : "Please enter your name.";
    },
    phone: function (v) {
      var digits = v.replace(/\D/g, "");
      var okChars = /^[+\d\s()-]+$/.test(v);
      return okChars && digits.length >= 7 && digits.length <= 15
        ? "" : "Enter a valid phone number (7 to 15 digits).";
    },
    email: function (v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Enter a valid email address.";
    }
  };

  function check(field, shake) {
    var input = field.querySelector("input");
    var error = field.querySelector(".error");
    var message = rules[input.id](input.value);
    error.textContent = message;
    field.classList.toggle("invalid", !!message);
    field.classList.toggle("valid", !message && input.value !== "");
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (message && shake) {
      field.classList.remove("shake");
      void field.offsetWidth; // restart the animation
      field.classList.add("shake");
    }
    return !message;
  }

  fields.forEach(function (field) {
    var input = field.querySelector("input");
    input.addEventListener("blur", function () {
      if (input.value !== "") check(field, false);
    });
    input.addEventListener("input", function () {
      if (field.classList.contains("invalid")) check(field, false);
    });
  });

  /* 3. Submit: validate, show a spinner, then a success state */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var firstBad = null;
    fields.forEach(function (field) {
      if (!check(field, true) && !firstBad) firstBad = field;
    });
    if (firstBad) {
      firstBad.querySelector("input").focus();
      return;
    }

    button.disabled = true;
    button.classList.add("loading");
    // No server yet: replace this timeout with a real fetch() to your backend.
    setTimeout(function () {
      button.classList.remove("loading");
      button.classList.add("sent");
      label.textContent = "Sent \u2713";
      setTimeout(function () {
        form.reset();
        fields.forEach(function (f) { f.classList.remove("valid", "invalid"); });
        button.classList.remove("sent");
        button.disabled = false;
        label.textContent = "Submit";
      }, 2500);
    }, 1000);
  });
})();