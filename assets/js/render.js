/* ==========================================================================
   AWS Student Builder Group — RBU
   Modular Page Renderers (Team, Events, Speakers, Contact)
   ========================================================================== */

(function () {
  "use strict";

  if (window.__SBG_RENDER_INITIALIZED__) return;
  window.__SBG_RENDER_INITIALIZED__ = true;

  var data = window.SBG_DATA || {};

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getTodayIso() {
    var now = new Date();
    return (
      now.getFullYear() + "-" +
      String(now.getMonth() + 1).padStart(2, "0") + "-" +
      String(now.getDate()).padStart(2, "0")
    );
  }

  function formatDate(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || "TBA";
    var parts = iso.split("-").map(Number);
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return parts[2] + " " + months[parts[1] - 1] + " " + parts[0];
  }

  function isUpcomingEvent(evt) {
    return Boolean(evt && evt.date && evt.date >= getTodayIso());
  }

  function sortByDateAsc(a, b) {
    return String(a.date || "").localeCompare(String(b.date || ""));
  }

  function sortByDateDesc(a, b) {
    return String(b.date || "").localeCompare(String(a.date || ""));
  }

  /* ==========================================================================
     Core Team Member Cards (with hover/focus avatar reveal)
     ========================================================================== */
  function renderCoreTeamCard(member) {
    var altText = member.name + " \u2014 " + member.role;
    return (
      '<article class="team-card" tabindex="0">' +
      '<div class="team-card-inner">' +
      '<div class="team-card-front">' +
      '<div class="team-card-media">' +
      '<img src="' + escapeHtml(member.frontImg) + '" alt="' + escapeHtml(altText) + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';">' +
      '<div class="team-card-fallback" style="display:none;" aria-hidden="true">' +
      "<small>Artwork slot</small>" +
      "</div>" +
      "</div>" +
      '<div class="team-card-meta">' +
      "<h3>" + escapeHtml(member.name) + "</h3>" +
      '<p class="team-card-role">' + escapeHtml(member.role) + "</p>" +
      "</div>" +
      "</div>" +
      '<div class="team-card-back">' +
      '<div class="team-card-media">' +
      '<img src="' + escapeHtml(member.backImg) + '" alt="' + escapeHtml(altText) + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';">' +
      '<div class="team-card-fallback" style="display:none;" aria-hidden="true">' +
      "<small>Photo unavailable</small>" +
      "</div>" +
      "</div>" +
      '<div class="team-card-meta">' +
      "<h3>" + escapeHtml(member.name) + "</h3>" +
      '<p class="team-card-role">' + escapeHtml(member.role) + "</p>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function renderMemberCard(member) {
    var altText = member.name + " \u2014 Member";
    return (
      '<article class="team-card" tabindex="0">' +
      '<div class="team-card-inner">' +
      '<div class="team-card-front">' +
      '<div class="team-card-media">' +
      '<img src="' + escapeHtml(member.frontImg) + '" alt="' + escapeHtml(altText) + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';">' +
      '<div class="team-card-fallback" style="display:none;" aria-hidden="true">' +
      "<small>Artwork slot</small>" +
      "</div>" +
      "</div>" +
      '<div class="team-card-meta">' +
      "<h3>" + escapeHtml(member.name) + "</h3>" +
      '<p class="team-card-role">Member</p>' +
      "</div>" +
      "</div>" +
      '<div class="team-card-back">' +
      '<div class="member-back-panel">' +
      "<strong>" + escapeHtml(member.name) + "</strong>" +
      "<span>MEMBER</span>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function renderTeamPage() {
    var grid = document.getElementById("core-team-grid");
    if (grid) {
      var core = data.coreTeam || [];
      if (!core.length) {
        grid.innerHTML = '<div class="empty-state">Core team profiles coming soon.</div>';
      } else {
        var leads = core.filter(function (m) { return m.tier === "lead"; });
        var heads = core.filter(function (m) { return m.tier !== "lead"; });
        grid.className = "team-layout";
        grid.innerHTML =
          '<div class="team-row-top">' + leads.map(renderCoreTeamCard).join("") + "</div>" +
          '<div class="team-row-bottom">' + heads.map(renderCoreTeamCard).join("") + "</div>";
      }
    }

    var membersGrid = document.getElementById("members-grid");
    if (membersGrid) {
      var members = data.members || [];
      membersGrid.innerHTML = members.length
        ? members.map(renderMemberCard).join("")
        : '<div class="empty-state">Member roster coming soon.</div>';
    }
  }

  /* ==========================================================================
     Events, Speakers & Contact Renderers
     ========================================================================== */
  function renderEventCard(evt) {
    return (
      '<article class="event-card">' +
      '<div class="event-card-media">' +
      '<img src="' + escapeHtml(evt.image) + '" alt="' + escapeHtml(evt.title) + " \u2014 " + escapeHtml(evt.speaker) + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';">' +
      '<div class="team-card-fallback" style="display:none;" aria-hidden="true">' +
      "<small>Poster unavailable</small>" +
      "</div>" +
      "</div>" +
      '<div class="event-card-body">' +
      '<p class="event-card-meta">' +
      escapeHtml(evt.speaker) + " (" + escapeHtml(evt.speakerRole) + ") &bull; " +
      escapeHtml(evt.dateLabel) + " &bull; " + escapeHtml(evt.timeLabel) + " &bull; " + escapeHtml(evt.mode) +
      "</p>" +
      "<h2>" + escapeHtml(evt.title) + "</h2>" +
      '<p class="event-card-brief">' + escapeHtml(evt.brief) + "</p>" +
      "</div>" +
      "</article>"
    );
  }

  function renderEventsPage() {
    var grid = document.getElementById("events-grid");
    if (!grid) return;

    var allEvents = data.events || [];
    grid.innerHTML = allEvents.length
      ? allEvents.map(renderEventCard).join('<hr class="event-divider" aria-hidden="true">')
      : '<div class="empty-state">No events listed right now.</div>';
  }

  function renderSpeakersPage() {
    var annContainer = document.getElementById("announcements-list");
    var spkContainer = document.getElementById("speakers-grid");

    if (annContainer) {
      var anns = (data.announcements || []).slice().sort(function (a, b) {
        if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
        return sortByDateDesc(a, b);
      });
      annContainer.innerHTML = anns.length
        ? anns.map(function (item) {
          var pinnedBadge = item.pinned ? '<span class="badge badge-purple">Pinned</span>' : "";
          return (
            '<article class="announcement-item' + (item.pinned ? " is-pinned" : "") + '">' +
            '<div class="announcement-date">' + escapeHtml(formatDate(item.date)) + "</div>" +
            '<div class="announcement-body">' +
            '<div class="card-meta">' + pinnedBadge + '<span class="badge">' + escapeHtml(item.tag || "Update") + "</span></div>" +
            "<h3>" + escapeHtml(item.title) + "</h3>" +
            "<p>" + escapeHtml(item.body) + "</p>" +
            "</div>" +
            "</article>"
          );
        }).join("")
        : '<div class="empty-state">No announcements yet.</div>';
    }

    if (spkContainer) {
      var speakers = (data.speakers || []).slice().sort(sortByDateDesc);
      spkContainer.innerHTML = speakers.length
        ? speakers.map(function (spk) {
          var isUpcoming = spk.date && spk.date >= getTodayIso();
          var badge = isUpcoming
            ? '<span class="badge badge-purple">Upcoming</span>'
            : '<span class="badge">Past</span>';
          return (
            '<article class="card">' +
            '<div class="person-head">' +
            '<div class="monogram" aria-hidden="true">' + escapeHtml(spk.initials || "SP") + "</div>" +
            "<div>" +
            "<h3>" + escapeHtml(spk.name) + "</h3>" +
            '<div class="person-role">' + escapeHtml(spk.role) + "</div>" +
            '<div class="card-meta">' + escapeHtml(spk.organization) + "</div>" +
            "</div>" +
            "</div>" +
            '<div class="card-meta">' + badge + "<span>" + escapeHtml(formatDate(spk.date)) + "</span></div>" +
            "<p><strong>Topic:</strong> " + escapeHtml(spk.topic) + "</p>" +
            "<p>" + escapeHtml(spk.bio) + "</p>" +
            "</article>"
          );
        }).join("")
        : '<div class="empty-state">Speaker profiles coming soon.</div>';
    }
  }

  function setupContactPage() {
    var form = document.getElementById("contact-form");
    var tabGeneral = document.getElementById("tab-general");
    var tabCollab = document.getElementById("tab-collaboration");
    var typeInput = document.getElementById("inquiry-type");
    var collabFields = document.getElementById("collab-fields");
    var messageLabel = document.getElementById("message-label");
    var formHeading = document.getElementById("contact-form-heading");
    var resultBox = document.getElementById("contact-result");
    if (!form || !tabGeneral || !tabCollab || !typeInput) return;

    function clearErrors() {
      form.querySelectorAll("[aria-invalid]").forEach(function (f) { f.removeAttribute("aria-invalid"); });
      form.querySelectorAll(".field-error").forEach(function (e) { e.textContent = ""; });
    }

    function setError(id, msg) {
      var input = document.getElementById(id);
      var err = document.getElementById("error-" + id);
      if (input) input.setAttribute("aria-invalid", "true");
      if (err) err.textContent = msg;
    }

    function setMode(mode) {
      var isCollab = mode === "collaboration";
      typeInput.value = isCollab ? "collaboration" : "general";
      tabGeneral.setAttribute("aria-selected", isCollab ? "false" : "true");
      tabCollab.setAttribute("aria-selected", isCollab ? "true" : "false");
      if (collabFields) collabFields.classList.toggle("is-hidden", !isCollab);
      if (formHeading) formHeading.textContent = isCollab ? "Collaboration / Partnership" : "General Inquiry";
      if (messageLabel) messageLabel.textContent = isCollab ? "Proposal Details *" : "Message *";
      if (resultBox) { resultBox.classList.add("is-hidden"); resultBox.innerHTML = ""; }
      clearErrors();
    }

    tabGeneral.addEventListener("click", function () { setMode("general"); });
    tabCollab.addEventListener("click", function () { setMode("collaboration"); });
    setMode(window.location.hash === "#collaborate" ? "collaboration" : "general");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearErrors();

      var isCollab = typeInput.value === "collaboration";
      var nameVal = (document.getElementById("contact-name").value || "").trim();
      var emailVal = (document.getElementById("contact-email").value || "").trim();
      var orgVal = (document.getElementById("contact-org").value || "").trim();
      var collabTypeVal = (document.getElementById("collab-type").value || "").trim();
      var messageVal = (document.getElementById("contact-message").value || "").trim();

      var valid = true;
      if (nameVal.length < 2) { setError("contact-name", "Please enter your name."); valid = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) { setError("contact-email", "Please enter a valid email address."); valid = false; }
      if (isCollab && orgVal.length < 2) { setError("contact-org", "Please enter your club, department, or organization."); valid = false; }
      if (isCollab && !collabTypeVal) { setError("collab-type", "Please select a collaboration type."); valid = false; }
      if (messageVal.length < 10) { setError("contact-message", "Please write at least 10 characters."); valid = false; }

      if (!valid) {
        if (resultBox) resultBox.classList.add("is-hidden");
        return;
      }

      if (resultBox) {
        var extra = isCollab
          ? "<br><strong>Organization:</strong> " + escapeHtml(orgVal) + " &middot; <strong>Type:</strong> " + escapeHtml(collabTypeVal)
          : "";
        resultBox.innerHTML =
          "<strong>Message checked!</strong> Your " + (isCollab ? "collaboration inquiry" : "general inquiry") +
          " looks good. Live form delivery is not connected yet, so feel free to say hello at our next meetup." +
          "<br><strong>From:</strong> " + escapeHtml(nameVal) + " (" + escapeHtml(emailVal) + ")" + extra;
        resultBox.classList.remove("is-hidden");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (document.body.dataset.rendered === "true") return;
    document.body.dataset.rendered = "true";
    var page = document.body.getAttribute("data-page");
    if (page === "team") renderTeamPage();
    else if (page === "events") renderEventsPage();
    else if (page === "speakers") renderSpeakersPage();
    else if (page === "contact") setupContactPage();
  });
})();

