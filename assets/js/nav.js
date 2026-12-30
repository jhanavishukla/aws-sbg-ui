/* ==========================================================================
   AWS Student Builder Group — RBU
   Shared Navigation, Footer & Standard-Mode Toggle (Section 1B)

   Reads central config from `window.SBG_DATA.site` in `assets/js/data.js`.
   Persists the "Skip to standard site" toggle in `localStorage`.
   ========================================================================== */

(function () {
  "use strict";

  var data = window.SBG_DATA || {};
  var site = data.site || {};
  var storageKey = site.standardModeKey || "aws_sbg_rbu_standard_mode";

  function readStandardMode() {
    try {
      return window.localStorage.getItem(storageKey) === "true";
    } catch (err) {
      return false;
    }
  }

  function writeStandardMode(enabled) {
    try {
      window.localStorage.setItem(storageKey, enabled ? "true" : "false");
    } catch (err) {
      /* Storage may be unavailable in restricted contexts */
    }
  }

  function applyStandardMode(enabled) {
    if (enabled) {
      document.documentElement.setAttribute("data-mode", "standard");
    } else {
      document.documentElement.removeAttribute("data-mode");
    }

    var buttons = document.querySelectorAll("[data-mode-toggle]");
    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", enabled ? "true" : "false");
      btn.textContent = enabled ? "Enable twilight view" : "Skip to standard site";
    });

    window.dispatchEvent(
      new CustomEvent("sbg:mode-change", { detail: { standard: enabled } })
    );
  }

  function toggleStandardMode() {
    var next = !readStandardMode();
    writeStandardMode(next);
    applyStandardMode(next);
  }

  function setStandardMode(enabled) {
    var flag = Boolean(enabled);
    writeStandardMode(flag);
    applyStandardMode(flag);
  }

  /* Apply persisted mode immediately before content renders */
  applyStandardMode(readStandardMode());

  /* Expose small helper for other scripts (e.g., tour.js in 1D) */
  window.SBG_MODE = {
    isStandard: readStandardMode,
    setStandard: setStandardMode,
    toggle: toggleStandardMode
  };

  function getCurrentPageFile() {
    var path = window.location.pathname || "";
    var file = path.substring(path.lastIndexOf("/") + 1);
    return file === "" ? "index.html" : file;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Original geometric stepped-brick brand mark (no moon, mascot, or rocket) */
  function brandMarkSvg() {
    return (
      '<svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
      '<rect x="1" y="1" width="30" height="30" rx="4" fill="#1f1b2e" stroke="#b829bf" stroke-width="2"></rect>' +
      '<rect x="6" y="19" width="20" height="6" fill="#4a2575"></rect>' +
      '<rect x="6" y="12" width="12" height="5" fill="#8f3cc4"></rect>' +
      '<rect x="20" y="12" width="6" height="5" fill="#f048f5"></rect>' +
      '<rect x="6" y="6" width="7" height="4" fill="#f048f5"></rect>' +
      "</svg>"
    );
  }

  function renderHeader() {
    var mount = document.getElementById("site-header");
    if (!mount || !Array.isArray(site.nav)) {
      return;
    }

    var current = getCurrentPageFile();
    var navItems = site.nav
      .map(function (item) {
        var isCurrent = item.href === current;
        var currentAttr = isCurrent ? ' aria-current="page"' : "";
        return (
          '<li><a href="' +
          escapeHtml(item.href) +
          '"' +
          currentAttr +
          ">" +
          escapeHtml(item.label) +
          "</a></li>"
        );
      })
      .join("");

    var isStandard = readStandardMode();
    mount.className = "site-header";
    mount.innerHTML =
      '<div class="container header-inner">' +
      '<a class="brand-link" href="index.html">' +
      brandMarkSvg() +
      "<span>" +
      escapeHtml(site.shortName || "AWS SBG RBU") +
      "</span>" +
      "</a>" +
      '<button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="primary-nav-wrap">Menu</button>' +
      '<div class="nav-wrap" id="primary-nav-wrap">' +
      '<nav aria-label="Primary">' +
      '<ul class="primary-nav">' +
      navItems +
      "</ul>" +
      "</nav>" +
      '<button type="button" class="mode-toggle" data-mode-toggle aria-pressed="' +
      (isStandard ? "true" : "false") +
      '">' +
      (isStandard ? "Enable twilight view" : "Skip to standard site") +
      "</button>" +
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
    if (!mount) {
      return;
    }

    var pageLinks = (site.footerLinks || [])
      .map(function (link) {
        return (
          '<li><a href="' +
          escapeHtml(link.href) +
          '">' +
          escapeHtml(link.label) +
          "</a></li>"
        );
      })
      .join("");

    var communityLinks = (site.communityLinks || [])
      .map(function (link) {
        var isExternal = /^https?:\/\//.test(link.href);
        var extAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
        return (
          '<li><a href="' +
          escapeHtml(link.href) +
          '"' +
          extAttrs +
          ">" +
          escapeHtml(link.label) +
          "</a></li>"
        );
      })
      .join("");

    var year = new Date().getFullYear();

    mount.className = "site-footer";
    mount.innerHTML =
      '<div class="container">' +
      '<div class="footer-grid">' +
      "<div>" +
      '<p class="footer-title">' +
      escapeHtml(site.clubName || "AWS Student Builder Group — RBU") +
      "</p>" +
      "<p>" +
      escapeHtml(site.tagline || "") +
      "</p>" +
      "<p>" +
      escapeHtml(site.contactPlaceholderNote || "") +
      "</p>" +
      "</div>" +
      "<div>" +
      '<p class="footer-title">Explore</p>' +
      '<ul class="footer-links">' +
      pageLinks +
      "</ul>" +
      "</div>" +
      "<div>" +
      '<p class="footer-title">Links</p>' +
      '<ul class="footer-links">' +
      communityLinks +
      "</ul>" +
      "</div>" +
      "</div>" +
      '<div class="footer-bottom">' +
      "<span>&copy; " +
      year +
      " " +
      escapeHtml(site.clubName || "AWS Student Builder Group — RBU") +
      "</span>" +
      "<span>Static UI prototype (Phase 1) &mdash; placeholder content only</span>" +
      "</div>" +
      "</div>";
  }

  function bindModeToggles() {
    document.addEventListener("click", function (event) {
      var target = event.target.closest("[data-mode-toggle]");
      if (target) {
        toggleStandardMode();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderFooter();
    bindModeToggles();
    applyStandardMode(readStandardMode());
  });
})();
