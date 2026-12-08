(function () {
  "use strict";

  var body = document.body;
  var h1 = document.querySelector("header h1");
  var band = document.querySelector(".band");
  var features = document.querySelectorAll(".feature");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Split the headline into words */
  if (h1) {
    var text = h1.textContent.trim();
    h1.setAttribute("aria-label", text);
    h1.innerHTML = "";
    text.split(/\s+/).forEach(function (w, i) {
      var span = document.createElement("span");
      span.className = "word";
      span.style.setProperty("--i", i);
      span.setAttribute("aria-hidden", "true");
      span.textContent = w;
      h1.appendChild(span);
      h1.appendChild(document.createTextNode(" "));
    });
  }

  /* 2. Hero entrance */
  body.classList.add("pre");
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      body.classList.remove("pre");
      body.classList.add("loaded");
    });
  });
  setTimeout(function () { body.classList.add("settled"); }, 2200);

  /* 3. Parallax on the food image band */
  if (band && !reduceMotion) {
    var ticking = false;
    var update = function () {
      var r = band.getBoundingClientRect();
      var offset = r.top + r.height / 2 - window.innerHeight / 2;
      var max = r.height * 0.15;
      band.style.setProperty("--shift", Math.max(-max, Math.min(max, offset * -0.15)) + "px");
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* 4. Features rise in and their icons draw themselves when scrolled into view */
  if (features.length && "IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    features.forEach(function (f) {
      f.classList.add("reveal");
      io.observe(f);
    });
  }
})();