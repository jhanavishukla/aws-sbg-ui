/* Lightweight hero grid spotlight (respects reduced motion) */
(function () {
  var hero = document.getElementById("hero-stage");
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

/* Interactive Micro Architectural Flow Line */
(function () {
  var track = document.querySelector(".flow-track");
  if (!track) return;
  var nodes = Array.prototype.slice.call(track.querySelectorAll(".flow-node"));
  var glider = track.querySelector(".flow-glider");
  if (!nodes.length || !glider) return;

  function moveGlider(node) {
    var trackRect = track.getBoundingClientRect();
    var nodeRect = node.getBoundingClientRect();
    var offsetX = nodeRect.left - trackRect.left;
    glider.style.width = nodeRect.width + "px";
    glider.style.transform = "translateX(" + offsetX + "px)";
  }

  function setActive(index) {
    nodes.forEach(function (n, i) {
      n.classList.toggle("active", i === index);
    });
    moveGlider(nodes[index]);
  }

  nodes.forEach(function (node, index) {
    node.addEventListener("click", function () {
      setActive(index);
    });
    node.addEventListener("mouseenter", function () {
      setActive(index);
    });
    node.addEventListener("focus", function () {
      setActive(index);
    });
  });

  window.addEventListener("resize", function () {
    var active = track.querySelector(".flow-node.active") || nodes[0];
    moveGlider(active);
  });

  setActive(0);
})();

