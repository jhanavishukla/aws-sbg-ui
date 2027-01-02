/* ==========================================================================
   AWS Student Builder Group — RBU
   Shared Top Bar (AWS Logo + Brand Label) & Footer Renderer (Home)
   ========================================================================== */

(function () {
  "use strict";

  if (window.__SBG_NAV_INITIALIZED__) return;
  window.__SBG_NAV_INITIALIZED__ = true;

  var data = window.SBG_DATA || {};
  var site = data.site || {};

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderHeader() {
    var mount = document.getElementById("site-header");
    if (!mount || mount.dataset.rendered === "true" || !Array.isArray(site.nav)) return;
    mount.dataset.rendered = "true";

    var navLinks = site.nav
      .map(function (item) {
        return '<li><a href="' + escapeHtml(item.href) + '" aria-current="page">' + escapeHtml(item.label) + "</a></li>";
      })
      .join("");

    mount.className = "site-header";
    mount.innerHTML =
      '<div class="container header-inner">' +
      '<a class="brand-link" href="index.html">' +
      '<img class="brand-chip" src="assets/img/brand-chip.svg" alt="AWS SBG RBU" width="36" height="36" onerror="this.style.display=\'none\';">' +
      '<span class="brand-divider" aria-hidden="true"></span>' +
      '<span class="brand-text">' + escapeHtml(site.brandLabel || "AWS STUDENT BUILDER GROUP RBU") + "</span>" +
      "</a>" +
      '<button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="primary-nav-wrap">Menu</button>' +
      '<div class="nav-wrap" id="primary-nav-wrap">' +
      '<nav aria-label="Primary"><ul class="primary-nav">' + navLinks + "</ul></nav>" +
      "</div>" +
      "</div>";

    var menuBtn = document.getElementById("menu-toggle");
    var navWrap = document.getElementById("primary-nav-wrap");
    if (menuBtn && navWrap) {
      menuBtn.addEventListener("click", function () {
        var open = navWrap.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        menuBtn.textContent = open ? "Close" : "Menu";
      });
    }
  }

  function renderFooter() {
    var mount = document.getElementById("site-footer");
    if (!mount || mount.dataset.rendered === "true") return;
    mount.dataset.rendered = "true";

    var connectLinks = (site.communityLinks || [])
      .map(function (link) {
        var ext = /^https?:\/\//.test(link.href) ? ' target="_blank" rel="noopener noreferrer"' : "";
        return '<li><a href="' + escapeHtml(link.href) + '"' + ext + ">" + escapeHtml(link.label) + "</a></li>";
      })
      .join("");

    var year = new Date().getFullYear();

    mount.className = "site-footer";
    mount.innerHTML =
      '<div class="container">' +
      '<div class="footer-grid">' +
      "<div>" +
      '<p class="footer-title">' + escapeHtml(site.clubName || "AWS Student Builder Group — RBU") + "</p>" +
      "<p>" + escapeHtml(site.tagline || "") + "</p>" +
      "</div>" +
      "<div>" +
      '<p class="footer-title">Connect</p>' +
      '<ul class="footer-links">' + connectLinks + "</ul>" +
      "</div>" +
      "</div>" +
      '<div class="footer-bottom">' +
      "<span>&copy; " + year + " " + escapeHtml(site.clubName || "AWS Student Builder Group — RBU") + "</span>" +
      "<span>Ramdeobaba University</span>" +
      "</div>" +
      "</div>";
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderFooter();
  });
})();
