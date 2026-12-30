/* ==========================================================================
   AWS Student Builder Group — RBU
   Central Configuration & Placeholder Data (Section 1B)

   STUDENT EDITING GUIDE:
   - Edit navigation links, footer links, and stats in `site`.
   - Add or update placeholder entries in `events`, `announcements`,
     `speakers`, and `team`.
   - Dates use ISO format (YYYY-MM-DD) so Upcoming vs. Past splits stay exact.
   - Keep placeholder labels clearly marked until verified details are approved.
   ========================================================================== */

window.SBG_DATA = {
  site: {
    clubName: "AWS Student Builder Group — RBU",
    shortName: "AWS SBG RBU",
    tagline:
      "Student-led cloud learning community at RBU. Placeholder static prototype for Meet-2 review.",
    standardModeKey: "aws_sbg_rbu_standard_mode",
    nav: [
      { label: "Home", href: "index.html" },
      { label: "About", href: "about.html" },
      { label: "Events", href: "events.html" },
      { label: "Speakers", href: "speakers.html" },
      { label: "Team", href: "team.html" },
      { label: "Contact", href: "contact.html" }
    ],
    footerLinks: [
      { label: "About the group", href: "about.html" },
      { label: "Upcoming & past events", href: "events.html" },
      { label: "Announcements & speakers", href: "speakers.html" },
      { label: "Meet the team", href: "team.html" },
      { label: "Collaboration inquiries", href: "contact.html#collaborate" }
    ],
    communityLinks: [
      { label: "GitHub Repo (Prototype)", href: "https://github.com/jhanavishukla/aws-sbg-ui" },
      { label: "Contact Form (Placeholder)", href: "contact.html" },
      { label: "Member Task Template", href: "https://github.com/jhanavishukla/aws-sbg-ui/issues/new/choose" }
    ],
    contactPlaceholderNote:
      "[Official club email and social handles will be added after approval.]",
    stats: [
      { value: "6", label: "Core static pages (Meet-2)" },
      { value: "3", label: "Upcoming 2027 placeholder events" },
      { value: "3", label: "Team groups (Faculty / Member / Community)" },
      { value: "0", label: "Backend dependencies in Phase 1" }
    ]
  },

  /* Checkpoints for the Home page guided quest strip */
  checkpoints: [
    {
      id: "cp-home",
      label: "01 Campus Gate",
      prompt: "Welcome to the static preview. Choose Start quest to step through each section, or use the direct links below.",
      targetHref: "about.html",
      targetLabel: "Read About"
    },
    {
      id: "cp-events",
      label: "02 Workshop Block",
      prompt: "Upcoming 2027 sessions and past 2026 recaps are separated automatically by ISO date.",
      targetHref: "events.html",
      targetLabel: "View Events"
    },
    {
      id: "cp-speakers",
      label: "03 Speaker Hall",
      prompt: "Dated announcements and placeholder speaker profiles live together on one clean page.",
      targetHref: "speakers.html",
      targetLabel: "See Speakers"
    },
    {
      id: "cp-team",
      label: "04 Builder Commons",
      prompt: "Faculty, core members, and community contributors render from one shared data array.",
      targetHref: "team.html",
      targetLabel: "Meet Team"
    }
  ],

  /* Events — strictly split into Upcoming vs. Past using event.date (YYYY-MM-DD).
     Relative to late December 2026: 2027 dates are Upcoming; 2026 dates are Past. */
  events: [
    {
      id: "evt-2027-01",
      title: "[Placeholder] Cloud Foundations Hands-On Lab",
      date: "2027-01-24",
      time: "14:00 - 16:00 IST",
      location: "[Campus Seminar Hall — TBD]",
      category: "Workshop",
      summary:
        "Placeholder overview for an introductory hands-on session covering cloud account hygiene, basic storage, and static hosting concepts.",
      registrationUrl: "contact.html"
    },
    {
      id: "evt-2027-02",
      title: "[Placeholder] Serverless Mini-Build Jam",
      date: "2027-02-14",
      time: "10:30 - 13:30 IST",
      location: "[Innovation Lab — TBD]",
      category: "Cloud Jam",
      summary:
        "Placeholder team sprint where students sketch and demo a small event-driven prototype using guided worksheets.",
      registrationUrl: "contact.html"
    },
    {
      id: "evt-2027-03",
      title: "[Placeholder] Architecture Study Circle",
      date: "2027-03-08",
      time: "15:00 - 16:30 IST",
      location: "[Online / Room TBD]",
      category: "Study Session",
      summary:
        "Placeholder peer study session reviewing core networking, IAM basics, and cost-awareness patterns.",
      registrationUrl: "contact.html"
    },
    {
      id: "evt-2026-11",
      title: "[Placeholder] Kickoff & Orientation Meetup",
      date: "2026-11-15",
      time: "14:00 - 15:30 IST",
      location: "[Main Auditorium — TBD]",
      category: "Orientation",
      summary:
        "Placeholder recap of an initial club orientation covering tracks, semester goals, and student volunteer roles.",
      registrationUrl: null
    },
    {
      id: "evt-2026-10",
      title: "[Placeholder] Git & Static Hosting Walkthrough",
      date: "2026-10-24",
      time: "11:00 - 12:30 IST",
      location: "[Lab Block B — TBD]",
      category: "Workshop",
      summary:
        "Placeholder recap of a beginner session on version control workflows, pull requests, and publishing static sites.",
      registrationUrl: null
    },
    {
      id: "evt-2026-09",
      title: "[Placeholder] Cloud Career Q&A Panel",
      date: "2026-09-18",
      time: "16:00 - 17:15 IST",
      location: "[Hybrid Session — TBD]",
      category: "Talk",
      summary:
        "Placeholder recap of a student-moderated panel discussing learning paths, certifications, and project portfolios.",
      registrationUrl: null
    }
  ],

  /* Dated announcements */
  announcements: [
    {
      id: "ann-01",
      title: "[Placeholder] Meet-2 Static UI Prototype Ready for Review",
      date: "2026-12-28",
      tag: "Update",
      pinned: true,
      body:
        "Placeholder notice: the six public pages, shared navigation config, and theme tokens are drafted for student review before Phase 2 backend planning."
    },
    {
      id: "ann-02",
      title: "[Placeholder] Spring 2027 Workshop Topic Poll",
      date: "2026-12-12",
      tag: "Notice",
      pinned: false,
      body:
        "Placeholder notice: link to the member voting form for upcoming January–March 2027 workshop topics will appear here once finalized."
    },
    {
      id: "ann-03",
      title: "[Placeholder] Call for Student Lightning-Talk Proposals",
      date: "2026-11-20",
      tag: "CFP",
      pinned: false,
      body:
        "Placeholder notice: students interested in sharing a 10-minute project breakdown can reach out via the Contact page collaboration tab."
    },
    {
      id: "ann-04",
      title: "[Placeholder] Semester Study Group Schedule Draft",
      date: "2026-10-05",
      tag: "Update",
      pinned: false,
      body:
        "Placeholder notice: weekly reading checklists and peer review dates will be published alongside verified faculty and venue details."
    }
  ],

  /* Speakers (all placeholder identities — no real names invented) */
  speakers: [
    {
      id: "spk-01",
      name: "[Speaker Placeholder 01]",
      role: "[Role Placeholder]",
      organization: "[Organization Placeholder]",
      topic: "Getting Started with Static Hosting & Cloud Basics",
      date: "2027-01-24",
      eventId: "evt-2027-01",
      initials: "S1",
      bio: "Placeholder speaker bio describing practical experience guiding student builders through their first cloud deployment."
    },
    {
      id: "spk-02",
      name: "[Speaker Placeholder 02]",
      role: "[Role Placeholder]",
      organization: "[Organization Placeholder]",
      topic: "Event-Driven Thinking for Campus Projects",
      date: "2027-02-14",
      eventId: "evt-2027-02",
      initials: "S2",
      bio: "Placeholder speaker bio focused on keeping small serverless architectures simple, observable, and affordable."
    },
    {
      id: "spk-03",
      name: "[Speaker Placeholder 03]",
      role: "[Role Placeholder]",
      organization: "[Organization Placeholder]",
      topic: "Least-Privilege Habits Early in Your Projects",
      date: "2027-03-08",
      eventId: "evt-2027-03",
      initials: "S3",
      bio: "Placeholder speaker bio covering approachable identity, access hygiene, and architecture review checklists."
    },
    {
      id: "spk-04",
      name: "[Speaker Placeholder 04]",
      role: "[Past Panelist Placeholder]",
      organization: "[Organization Placeholder]",
      topic: "Building a Clear Student Project Portfolio",
      date: "2026-09-18",
      eventId: "evt-2026-09",
      initials: "S4",
      bio: "Placeholder speaker bio from the archived September 2026 Q&A session."
    }
  ],

  /* Team — single shared model rendered into 3 sections by `group`:
     "faculty" | "member" | "community" */
  team: [
    {
      id: "tm-fac-01",
      name: "[Faculty Advisor Placeholder 01]",
      role: "[Faculty Coordinator — TBD]",
      group: "faculty",
      focus: "Club Governance & Academic Support",
      initials: "F1",
      bio: "Placeholder profile for the faculty advisor supporting campus scheduling, reviews, and student mentorship.",
      links: { github: "#", linkedin: "#" }
    },
    {
      id: "tm-fac-02",
      name: "[Faculty Mentor Placeholder 02]",
      role: "[Department Mentor — TBD]",
      group: "faculty",
      focus: "Cloud Curriculum & Lab Access",
      initials: "F2",
      bio: "Placeholder profile for a department mentor advising on lab infrastructure and workshop readiness.",
      links: { github: "#", linkedin: "#" }
    },
    {
      id: "tm-mem-01",
      name: "[Core Member Placeholder 01]",
      role: "[Group Lead — TBD]",
      group: "member",
      focus: "Program & Planning",
      initials: "M1",
      bio: "Placeholder bio for the student coordinator organizing meetups, partnerships, and member onboarding.",
      links: { github: "#", linkedin: "#" }
    },
    {
      id: "tm-mem-02",
      name: "[Core Member Placeholder 02]",
      role: "[Technical Lead — TBD]",
      group: "member",
      focus: "Workshops & Demos",
      initials: "M2",
      bio: "Placeholder bio for the student preparing hands-on lab guides and reviewing demo repositories.",
      links: { github: "#", linkedin: "#" }
    },
    {
      id: "tm-mem-03",
      name: "[Core Member Placeholder 03]",
      role: "[Web & Design Lead — TBD]",
      group: "member",
      focus: "Frontend Prototype & Docs",
      initials: "M3",
      bio: "Placeholder bio for the student maintaining the static site templates, accessibility checks, and issue board.",
      links: { github: "#", linkedin: "#" }
    },
    {
      id: "tm-mem-04",
      name: "[Core Member Placeholder 04]",
      role: "[Events & Outreach Lead — TBD]",
      group: "member",
      focus: "Speaker Coordination",
      initials: "M4",
      bio: "Placeholder bio for the student coordinating speaker invites, schedules, and post-event summaries.",
      links: { github: "#", linkedin: "#" }
    },
    {
      id: "tm-com-01",
      name: "[Community Contributor Placeholder 01]",
      role: "[Volunteer — TBD]",
      group: "community",
      focus: "Documentation & Notes",
      initials: "C1",
      bio: "Placeholder bio for a community volunteer compiling workshop notes and beginner troubleshooting tips.",
      links: { github: "#", linkedin: "#" }
    },
    {
      id: "tm-com-02",
      name: "[Community Contributor Placeholder 02]",
      role: "[Volunteer — TBD]",
      group: "community",
      focus: "Peer Study Circle",
      initials: "C2",
      bio: "Placeholder bio for a student helper facilitating peer Q&A during study circle sessions.",
      links: { github: "#", linkedin: "#" }
    },
    {
      id: "tm-com-03",
      name: "[Community Contributor Placeholder 03]",
      role: "[Volunteer — TBD]",
      group: "community",
      focus: "Media & Recap Posts",
      initials: "C3",
      bio: "Placeholder bio for a student contributor helping prepare event recaps and visual announcements.",
      links: { github: "#", linkedin: "#" }
    }
  ]
};
