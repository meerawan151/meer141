(function () {
  "use strict";

  var body = document.body;
  var header = document.querySelector("header");
  var input = document.querySelector(".hero input");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Entrance: header drops in, then logo, headline, search box */
  body.classList.add("pre");
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      body.classList.remove("pre");
      body.classList.add("loaded");
    });
  });
  setTimeout(function () { body.classList.add("settled"); }, 1600);

  /* 2. Header turns solid red after scrolling */
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 3. Scroll-triggered effects: steps slide in, social icons pop in */
  function whenVisible(targets, threshold, action) {
    if (!targets.length || !("IntersectionObserver" in window) || reduceMotion) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { action(e.target); io.unobserve(e.target); }
      });
    }, { threshold: threshold });
    targets.forEach(function (t) { io.observe(t); });
  }

  var steps = document.querySelectorAll(".steps li");
  steps.forEach(function (li) { if (!reduceMotion) li.classList.add("reveal"); });
  whenVisible(steps, 0.3, function (li) { li.classList.add("visible"); });

  var social = document.querySelector(".social");
  if (social) {
    var links = social.querySelectorAll("a");
    links.forEach(function (a, i) { a.style.setProperty("--i", i); });
    whenVisible([social], 0.6, function () {
      links.forEach(function (a) { a.classList.add("pop"); });
    });
  }

  /* 4. Typing animation in the search placeholder */
  if (input && !reduceMotion) {
    var prefix = "Search ";
    var phrases = ["restaurants near you", "a cuisine, like Thai or BBQ", "a dish, like biryani", "a cafe for dessert"];
    var p = 0, c = 0, deleting = false, typing = true, timer;

    function tick() {
      if (!typing) return;
      var text = phrases[p];
      c += deleting ? -1 : 1;
      input.placeholder = prefix + text.slice(0, c);
      if (!deleting && c === text.length) { deleting = true; timer = setTimeout(tick, 1400); return; }
      if (deleting && c === 0) { deleting = false; p = (p + 1) % phrases.length; timer = setTimeout(tick, 350); return; }
      timer = setTimeout(tick, deleting ? 35 : 70);
    }
    timer = setTimeout(tick, 1400);

    input.addEventListener("focus", function () {
      typing = false;
      clearTimeout(timer);
      input.placeholder = "Search restaurant, cuisine or a dish";
    });
    input.addEventListener("blur", function () {
      if (input.value === "") { typing = true; deleting = false; c = 0; timer = setTimeout(tick, 600); }
    });
  }
})();