/* ==========================================================================
   AWS Student Builder Group — RBU
   Central Site Configuration & Community Data
   ========================================================================== */

window.SBG_DATA = {
  site: {
    clubName: "AWS Student Builder Group — RBU",
    brandLabel: "AWS STUDENT BUILDER GROUP RBU",
    tagline:
      "Student-led cloud learning community at Ramdeobaba University focused on hands-on workshops, study circles, and open projects.",
    nav: [
      { label: "Home", href: "index.html" },
      { label: "About", href: "about.html" },
      { label: "Events", href: "events.html" },
      { label: "Team", href: "team.html" },
      { label: "Speakers", href: "speakers.html" },
      { label: "Contact", href: "contact.html" }
    ],
    footerLinks: [
      { label: "About", href: "about.html" },
      { label: "Events", href: "events.html" },
      { label: "Team", href: "team.html" },
      { label: "Speakers", href: "speakers.html" },
      { label: "Contact", href: "contact.html" }
    ],
    communityLinks: [
      { label: "Contact the group", href: "contact.html" },
      { label: "Propose a workshop", href: "contact.html#collaborate" },
      { label: "GitHub repository", href: "https://github.com/jhanavishukla/aws-sbg-ui" }
    ]
  },

  /* 6 Core Team Member Cards rendered on team.html (2 top + 4 bottom) */
  coreTeam: [
    {
      id: "tm-01",
      name: "Arpit Gupta",
      role: "Group Leader",
      tier: "lead",
      frontImg: "assets/img/team/mascot-male-hoodie.jpg",
      backImg: "assets/img/team/member-1-real.jpg"
    },
    {
      id: "tm-02",
      name: "Grisha Lala",
      role: "Campus Leader",
      tier: "lead",
      frontImg: "assets/img/team/mascot-female-varsity.jpg",
      backImg: "assets/img/team/member-2-real.jpg"
    },
    {
      id: "tm-03",
      name: "Prince Maurya",
      role: "Technical Head",
      tier: "head",
      frontImg: "assets/img/team/mascot-male-hoodie.jpg",
      backImg: "assets/img/team/member-3-real.jpg"
    },
    {
      id: "tm-04",
      name: "Teena Motwani",
      role: "Social Media & Graphics Head",
      tier: "head",
      frontImg: "assets/img/team/mascot-female-tablet.jpg",
      backImg: "assets/img/team/member-4-real.jpg"
    },
    {
      id: "tm-05",
      name: "Rushikesh Batkamwar",
      role: "Events Head",
      tier: "head",
      frontImg: "assets/img/team/mascot-male-hoodie.jpg",
      backImg: "assets/img/team/member-5-real.jpg"
    },
    {
      id: "tm-06",
      name: "Arya Singh",
      role: "Marketing Head",
      tier: "head",
      frontImg: "assets/img/team/mascot-female-glasses.jpg",
      backImg: "assets/img/team/member-6-real.jpg"
    }
  ],

  /* 26 General Members rendered on team.html below Core Team */
  members: [
    { name: "Divyansh Gupta", gender: "male", frontImg: "assets/img/team/mascot-male-hoodie.jpg" },
    { name: "Jayraj Joshi", gender: "male", frontImg: "assets/img/team/mascot-male-hoodie.jpg" },
    { name: "Krish Chachada", gender: "male", frontImg: "assets/img/team/mascot-male-hoodie.jpg" },
    { name: "Rucha Yerunkar", gender: "female", frontImg: "assets/img/team/mascot-female-varsity.jpg" },
    { name: "Taran Wadhawan", gender: "male", frontImg: "assets/img/team/mascot-male-hoodie.jpg" },
    { name: "Aditi Paul", gender: "female", frontImg: "assets/img/team/mascot-female-tablet.jpg" },
    { name: "Anand Sadani", gender: "male", frontImg: "assets/img/team/mascot-male-hoodie.jpg" },
    { name: "Anushka Thorat", gender: "female", frontImg: "assets/img/team/mascot-female-glasses.jpg" },
    { name: "Arsh Anirudh", gender: "male", frontImg: "assets/img/team/mascot-male-hoodie.jpg" },
    { name: "Arya Dhanule", gender: "female", frontImg: "assets/img/team/mascot-female-varsity.jpg" },
    { name: "Atharva Goliwale", gender: "male", frontImg: "assets/img/team/mascot-male-hoodie.jpg" },
    { name: "Divyansh Sharma", gender: "male", frontImg: "assets/img/team/mascot-male-hoodie.jpg" },
    { name: "Heramb Purohit", gender: "male", frontImg: "assets/img/team/mascot-male-hoodie.jpg" },
    { name: "Ishanya Kejriwal", gender: "female", frontImg: "assets/img/team/mascot-female-tablet.jpg" },
    { name: "Jahnavi Joshi", gender: "female", frontImg: "assets/img/team/mascot-female-glasses.jpg" },
    { name: "Jhanavi Shukla", gender: "female", frontImg: "assets/img/team/mascot-female-varsity.jpg" },
    { name: "Kishan Bhattad", gender: "male", frontImg: "assets/img/team/mascot-male-hoodie.jpg" },
    { name: "Lavanya Mawale", gender: "female", frontImg: "assets/img/team/mascot-female-tablet.jpg" },
    { name: "Mansi Lacchhode", gender: "female", frontImg: "assets/img/team/mascot-female-glasses.jpg" },
    { name: "Mrudula Chaudhari", gender: "female", frontImg: "assets/img/team/mascot-female-varsity.jpg" },
    { name: "Naman Kawadkar", gender: "male", frontImg: "assets/img/team/mascot-male-hoodie.jpg" },
    { name: "Pranav Lende", gender: "male", frontImg: "assets/img/team/mascot-male-hoodie.jpg" },
    { name: "Shourya Rai", gender: "male", frontImg: "assets/img/team/mascot-male-hoodie.jpg" },
    { name: "Tanvir Kanjoe", gender: "male", frontImg: "assets/img/team/mascot-male-hoodie.jpg" },
    { name: "Trisha Thepale", gender: "female", frontImg: "assets/img/team/mascot-female-tablet.jpg" },
    { name: "Vedant Sikariya", gender: "male", frontImg: "assets/img/team/mascot-male-hoodie.jpg" }
  ],

  events: [
    {
      id: "evt-tech-convo",
      title: "The Tech Convo",
      brief: "A walkthrough of moving from frontend engineering into cloud-native DevOps architecture, covering practical career pivots and real-world tooling.",
      speaker: "Hari Vedam",
      speakerRole: "Ansible Architect, Red Hat",
      dateLabel: "16 November, 2026",
      timeLabel: "06:00 PM IST",
      mode: "Online (Google Meet)",
      image: "assets/img/events/tech-convo-hari-vedam.jpg"
    },
    {
      id: "evt-finding-niche",
      title: "Finding Your Niche in Tech",
      brief: "An honest look at building an unconventional tech path and getting the most out of AWS re:Invent without chasing every trend at once.",
      speaker: "Hiroko Nishimura",
      speakerRole: "AWS Community Hero, Technical Instructor & Technical Writer",
      dateLabel: "Thursday, 17 Dec 2026",
      timeLabel: "7:30 PM IST",
      mode: "Online",
      image: "assets/img/events/finding-your-niche-hiroko-nishimura.jpg"
    }
  ],

  announcements: [
    {
      id: "ann-01",
      title: "Spring 2027 Workshop Schedule",
      date: "2026-12-28",
      tag: "Update",
      pinned: true,
      body:
        "Room slots for January through March 2027 are being finalized. Confirmed timings and registration links will be posted here."
    },
    {
      id: "ann-02",
      title: "Open Call for Student Lightning Talks",
      date: "2026-11-20",
      tag: "Speakers",
      pinned: false,
      body:
        "Interested in sharing a 10-minute walkthrough of something you built or debugged? Reach out through the Collaboration tab."
    }
  ],

  speakers: [
    {
      id: "spk-01",
      name: "Speaker TBA",
      role: "Workshop Lead",
      organization: "Details coming soon",
      topic: "Getting Started with Static Hosting & Cloud Basics",
      date: "2027-01-24",
      initials: "01",
      bio: "Confirmed speaker profile and bio will be shared ahead of the January 2027 hands-on lab."
    },
    {
      id: "spk-02",
      name: "Speaker TBA",
      role: "Guest Builder",
      organization: "Details coming soon",
      topic: "Event-Driven Thinking for Campus Projects",
      date: "2027-02-14",
      initials: "02",
      bio: "Speaker details for the February Serverless Mini-Build Jam will be posted once confirmed."
    }
  ]
};
