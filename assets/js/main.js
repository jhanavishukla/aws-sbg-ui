/* Lightweight hero grid spotlight (respects reduced motion) */
(function () {
  var hero = document.getElementById("home") || document.getElementById("hero-stage");
  if (!hero) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  hero.addEventListener("pointermove", function (e) {
    var rect = hero.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;
    hero.style.setProperty("--spot-x", x + "px");
    hero.style.setProperty("--spot-y", y + "px");
    hero.classList.add("has-spotlight");
  });

  hero.addEventListener("pointerleave", function () {
    hero.classList.remove("has-spotlight");
  });
})();

/* One-shot section reveal & scroll-spy via IntersectionObserver */
(function () {
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var revealObserver = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(function (el) {
    revealObserver.observe(el);
  });

  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".primary-nav a"));
  if (!sections.length || !navLinks.length) return;

  var mapHref = {
    home: "index.html",
    about: "about.html",
    events: "events.html",
    team: "team.html",
    speakers: "speakers.html"
  };

  var spyObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var targetHref = mapHref[entry.target.id];
      if (!targetHref) return;
      navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === targetHref);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach(function (sec) {
    spyObserver.observe(sec);
  });
})();

/* Ease-out count-up animation for About stats (idempotent) */
(function () {
  if (window.__SBG_COUNTERS_INIT__) return;
  window.__SBG_COUNTERS_INIT__ = true;

  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-target]"));
  if (!counters.length) return;

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    counters.forEach(function (el) {
      el.dataset.animated = "true";
      el.textContent = el.getAttribute("data-target") + (el.getAttribute("data-suffix") || "");
    });
    return;
  }

  function animateCounter(el) {
    if (el.dataset.animated === "true") return;
    el.dataset.animated = "true";

    var target = parseInt(el.getAttribute("data-target"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 900;
    var start = null;
    var rafId = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var elapsed = timestamp - start;
      var t = Math.min(elapsed / duration, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      var current = Math.round(eased * target);
      el.textContent = current + suffix;
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
        if (rafId) window.cancelAnimationFrame(rafId);
      }
    }

    el.textContent = "0" + suffix;
    rafId = window.requestAnimationFrame(step);
  }

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
    return;
  }

  var counterObserver = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.25 });

  counters.forEach(function (el) {
    counterObserver.observe(el);
  });
})();
