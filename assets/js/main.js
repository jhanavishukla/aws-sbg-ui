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

/* Interactive retro sprite controller */
document.addEventListener("DOMContentLoaded", function () {
  var stage = document.getElementById("builderStage");
  var canvas = document.getElementById("spriteCanvas");
  var bubble = document.getElementById("mascotBubble");
  var bubbleSymbol = document.getElementById("bubbleSymbol");
  var bubbleText = document.getElementById("bubbleText");

  if (!stage || !canvas || !bubble || !bubbleSymbol || !bubbleText) return;

  var ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;

  var prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var expressions = [
    { mood: "learn",   symbol: "\u25c6", text: "LEARN" },
    { mood: "build",   symbol: "\u25a0", text: "BUILD" },
    { mood: "connect", symbol: "\u2726", text: "CONNECT" }
  ];

  var frames = [];
  var loadedCount = 0;
  var totalFrames = 13;

  var rows = {
    idle: [0, 1, 0, 3],
    wave: [4, 5, 6, 7]
  };

  var mode = "idle";
  var isHovered = false;
  var frameCursor = 0;
  var frameElapsed = 0;
  var currentMood = "build";
  var autoTimer = null;
  var lastTime = performance.now();

  function applyMood(item) {
    currentMood = item.mood;
    bubble.setAttribute("data-mood", item.mood);
    bubbleSymbol.textContent = item.symbol;
    bubbleText.textContent = item.text;
  }

  function pickRandomMood() {
    var choices = expressions.filter(function (e) {
      return e.mood !== currentMood;
    });
    var next = choices[Math.floor(Math.random() * choices.length)];
    applyMood(next);
  }

  function scheduleAutoBubble() {
    clearTimeout(autoTimer);
    if (prefersReducedMotion || isHovered) return;
    var delay = 2800 + Math.floor(Math.random() * 1700);
    autoTimer = setTimeout(function () {
      pickRandomMood();
      scheduleAutoBubble();
    }, delay);
  }

  function drawFrame(frameIndex) {
    var frameImg = frames[frameIndex];
    if (!frameImg || !frameImg.complete || frameImg.naturalWidth === 0) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(frameImg, 0, 0, canvas.width, canvas.height);
  }

  function swapExpression() {
    mode = "wave";
    frameCursor = (frameCursor + 1) % rows.wave.length;
    frameElapsed = 0;
    pickRandomMood();
    drawFrame(rows.wave[frameCursor]);
  }

  stage.addEventListener("mouseenter", function () {
    isHovered = true;
    clearTimeout(autoTimer);
    mode = "wave";
    frameCursor = 0;
    frameElapsed = 0;
    pickRandomMood();
  });

  stage.addEventListener("focusin", function () {
    isHovered = true;
    clearTimeout(autoTimer);
    mode = "wave";
    frameCursor = 0;
    frameElapsed = 0;
    pickRandomMood();
  });

  stage.addEventListener("mouseleave", function () {
    isHovered = false;
    mode = "idle";
    frameCursor = 0;
    frameElapsed = 0;
    scheduleAutoBubble();
  });

  stage.addEventListener("focusout", function () {
    isHovered = false;
    mode = "idle";
    frameCursor = 0;
    frameElapsed = 0;
    scheduleAutoBubble();
  });

  stage.addEventListener("click", swapExpression);
  stage.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      swapExpression();
    }
  });

  function tick(now) {
    var dt = now - lastTime;
    lastTime = now;

    if (prefersReducedMotion) {
      drawFrame(0);
      return;
    }

    var seq = rows[mode];
    var stepMs = mode === "wave" ? 200 : 550;
    frameElapsed += dt;

    if (frameElapsed >= stepMs) {
      frameElapsed = 0;
      frameCursor = (frameCursor + 1) % seq.length;
    }

    drawFrame(seq[frameCursor]);
    requestAnimationFrame(tick);
  }

  scheduleAutoBubble();

  for (var i = 0; i < totalFrames; i += 1) {
    (function (index) {
      var img = new Image();
      img.onload = function () {
        loadedCount += 1;
        if (index === 0) {
          drawFrame(0);
          requestAnimationFrame(tick);
        }
      };
      img.src = "assets/images/sprite/frame-" + index + ".png";
      frames[index] = img;
    })(i);
  }
});
