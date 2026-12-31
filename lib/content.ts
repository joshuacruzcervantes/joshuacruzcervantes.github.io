/**
 * =============================================================================
 *  CONTENT CONFIG  —  THE ONLY FILE YOU NEED TO EDIT FOR TEXT CHANGES
 * =============================================================================
 *
 *  Everything the website says lives here. Change a string in this file and it
 *  updates everywhere it appears. You do NOT need to touch any React component
 *  to update your name, bio, skills, certs, projects, or links.
 *
 *  Tips for editing safely:
 *   - Keep the quotes "" around text.
 *   - Items inside [ ] are lists; separate each item with a comma.
 *   - Don't delete the field names on the left of the colon (e.g. `title:`).
 *   - After saving, the dev server reloads automatically.
 *
 *  The `as const` at the very bottom just locks the shape so TypeScript can
 *  help you catch typos — you can ignore it.
 * =============================================================================
 */

export const content = {
  /* ------------------------------------------------------------------ */
  /*  SITE-WIDE / SEO                                                    */
  /* ------------------------------------------------------------------ */
  site: {
    name: "Joshua Cervantes",
    // Shown in the browser tab and search results.
    title: "Joshua Cervantes | IT Instructor & Industry Practitioner",
    description:
      "IT instructor at ACLC Baliuag and MSIT student at PUP, with 6 years of enterprise IT Support and Operations experience. I teach networking, security, programming, and systems.",
    // Used by the logo/brand in the navbar. "Sir Vantes" is the teaching brand.
    brandShort: "Sir Vantes",
    url: "https://joshuacervantes.online", // the live site (custom domain on GitHub Pages)
    orcidId: "0009-0000-5226-5244",
    orcidUrl: "https://orcid.org/0009-0000-5226-5244",
  },

  /* ------------------------------------------------------------------ */
  /*  SOCIALS  —  one shared list, used by Contact and the Footer.       */
  /*  `icon` picks the brand glyph (see components/SocialLinks.tsx).     */
  /*  Add or reorder freely; both places update automatically.           */
  /* ------------------------------------------------------------------ */
  socials: [
    { label: "TikTok", icon: "tiktok", href: "https://www.tiktok.com/@sirvantes.tt" },
    { label: "YouTube", icon: "youtube", href: "https://www.youtube.com/@ytsirvantes" },
    { label: "Facebook", icon: "facebook", href: "https://www.facebook.com/sirvantes.fb" },
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/joshuacruzcervantes/" },
  ],

  /* ------------------------------------------------------------------ */
  /*  NAVIGATION  —  the links in the top bar (anchor to section ids)    */
  /* ------------------------------------------------------------------ */
  nav: [
    { label: "About", href: "/#about" },
    { label: "Teaching", href: "/#teaching" },
    { label: "Research", href: "/blog/" },
    { label: "Automation", href: "/#automation" },
    { label: "Contact", href: "/#contact" },
  ],

  // Secondary pages: shown in the footer instead of the top bar.
  footerLinks: [
    { label: "Teaching Record", href: "/teaching-record/" },
    { label: "Student Labs", href: "/labs/" },
    { label: "Open Data", href: "/data/" },
    { label: "Work With Me", href: "/work-with-me/" },
    { label: "Free Reviewers", href: "/quiz/#reviewers" },
    { label: "Privacy", href: "/privacy/" },
  ],

  // The prominent button in the navbar (was "View CV"). Sends students to the
  // quiz hub.
  navCta: { label: "Find Your Path", href: "/quiz/" },

  /* ------------------------------------------------------------------ */
  /*  AS SEEN ON  —  a thin credibility strip rendered under the hero.   */
  /*  Text only. No TV footage (repost permission unconfirmed).          */
  /* ------------------------------------------------------------------ */
  asSeenOn: {
    label: "As seen on",
    outlet: "NET25 Kada Umaga",
    note: "Invited on national TV as a resource person on artificial intelligence.",
  },

  /* ------------------------------------------------------------------ */
  /*  IDENTITIES  —  the three hats, shown as a strip under the hero.    */
  /* ------------------------------------------------------------------ */
  identities: [
    {
      title: "Instructor",
      detail:
        "IT faculty at ACLC Baliuag. I teach networking, security, programming, and systems, and I write my own courses.",
    },
    {
      title: "Researcher",
      detail:
        "Taking my MSIT at PUP on the way to a doctorate in IT. My focus is learning analytics and how IT is actually taught.",
    },
    {
      title: "Content Creator",
      detail:
        "Sir Vantes: free Tagalog IT education on YouTube and TikTok, and a resource person on national television.",
    },
  ],

  /* ------------------------------------------------------------------ */
  /*  SOCIAL STATS  —  followers and total views per platform.           */
  /*  Read 2026-12-30:                                                   */
  /*   TikTok: 12,449 followers (API); 56 posts on the profile summed    */
  /*     = about 2,213,000 views.                                        */
  /*   Facebook Page: 21,697 followers; 2,696,708 views (Page API).      */
  /*   YouTube: 467 subscribers; channel total 29,824 views (API).       */
  /*   Total views about 4,939,000 = "4.9M+"; followers 34,613 = "34.6K".*/
  /*  Update these numbers by hand now and then.                         */
  /* ------------------------------------------------------------------ */
  socialStats: {
    asOf: "December 30, 2026",
    totalViews: "4.9M+",
    totalFollowers: "34.6K",
    platforms: [
      { name: "TikTok", icon: "tiktok", handle: "@sirvantes.tt", href: "https://www.tiktok.com/@sirvantes.tt", followers: "12.4K", followersLabel: "followers", views: "2.2M" },
      { name: "Facebook", icon: "facebook", handle: "sirvantes.fb", href: "https://www.facebook.com/sirvantes.fb", followers: "21.6K", followersLabel: "followers", views: "2.6M" },
      { name: "YouTube", icon: "youtube", handle: "@ytsirvantes", href: "https://www.youtube.com/@ytsirvantes", followers: "467", followersLabel: "subscribers", views: "29.8K" },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  YOUTUBE TOP  —  top 3 videos by views on @ytsirvantes.             */
  /*  Views checked on 2026-12-30; update them by hand now and then.     */
  /*  Thumbnails load from YouTube (i.ytimg.com, allowed in the CSP).    */
  /* ------------------------------------------------------------------ */
  youtubeTop: {
    kicker: "On YouTube",
    heading: "My top videos on YouTube.",
    intro: "Real job ads, counted one by one, explained in plain Taglish.",
    channelUrl: "https://www.youtube.com/@ytsirvantes",
    videos: [
      { id: "ZADePzlyDoc", title: "I Checked 100 IT Job Ads: Is BSIT Worth It in the Philippines?", views: "17K views" },
      { id: "yYFJqLh5R8M", title: "Tech Jobs Tier List Philippines 2026: Which IT Job Pays ₱152K?", views: "13K views" },
      { id: "B01sC-ntj5E", title: "Build & Fix a Network with Packet Tracer (30+ Min Tagalog Course)", views: "803 views" },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  PARTNERS  —  brands Joshua officially partners with.               */
  /* ------------------------------------------------------------------ */
  partners: {
    kicker: "Partners",
    heading: "Brands I work with.",
    items: [
      {
        name: "Elevate Pay",
        href: "https://www.elevatepay.co",
        blurb:
          "USD accounts for Filipino freelancers and remote workers. Get paid from Upwork, Fiverr, PayPal, and Deel, then convert to pesos at competitive rates.",
        tag: "Official partner",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  FEATURED  —  the big NET25 section right under the hero.           */
  /*  Images are deinterlaced stills from the segment recording.         */
  /* ------------------------------------------------------------------ */
  featured: {
    kicker: "As seen on national TV",
    outlet: "NET25",
    show: "Kada Umaga",
    headline: "Resource person on superintelligent AI, live on national television.",
    detail:
      "A twenty-minute live conversation with the three hosts. I explained narrow AI, AGI, and superintelligence for a general audience and ran two live demos of generative AI tools. The hosts invited me back for future segments.",
    date: "September 22, 2026 · Aired live",
    facts: [
      { value: "20 min", label: "live segment" },
      { value: "2", label: "live AI demos" },
      { value: "Invited", label: "back on the show" },
    ],
    image: "/media/net25-onair-main.jpg",
    imageAlt: "Joshua Cervantes laughing on the NET25 Kada Umaga set",
    imageWide: "/media/net25-onair-host.jpg",
    imageWideAlt: "Joshua Cervantes laughing with a Kada Umaga host",
    href: "https://www.youtube.com/watch?v=8mToSdE6XFU",
    hrefLabel: "Watch the segment",
  },

  /* ------------------------------------------------------------------ */
  /*  MEDIA  —  the "On camera" section (TV + channel).                 */
  /* ------------------------------------------------------------------ */
  media: {
    kicker: "On camera",
    heading: "Media & Public Engagement",
    // The most-watched clip, shown as a reliable card (TikTok's live embed
    // rate-limits, so we link out instead of embedding).
    viralClip: {
      cover: "/media/viral-frv01.jpg",
      title: "IT vs IS vs CS vs CpE: Ano ang pinagkaiba?",
      views: "790.9K views",
      series: "Most-watched \u00b7 FRV series",
      blurb:
        "My most-watched video: a plain-Tagalog breakdown of the four IT-related degree programs, from the Sir Vantes Frequently Raised Questions series.",
      href: "https://www.tiktok.com/@sirvantes.tt/video/7657884987919781128",
      hrefLabel: "Watch on TikTok",
    },
    items: [
      {
        title: "Resource Person, NET25 Kada Umaga",
        period: "September 22, 2026 · aired live",
        image: "/media/net25-panel.jpg",
        imageAlt: "Joshua Cervantes on the NET25 Kada Umaga panel",
        href: "https://www.youtube.com/watch?v=8mToSdE6XFU",
        hrefLabel: "Watch the segment",
        detail:
          "Invited on live national television as the resource person on super intelligent AI, a twenty-minute conversation with the three hosts. I explained narrow AI, AGI, and superintelligence for a general audience, with two live demonstrations of generative AI tools.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  LABS  —  the student playground at /labs                           */
  /*  Each entry becomes a card on the labs page. Add a new lab by       */
  /*  dropping a self-contained HTML file in /public and appending here. */
  /* ------------------------------------------------------------------ */
  labsPage: {
    heading: "Labs Playground",
    kicker: "Hands-on practice",
    intro:
      "Pick a lab and run it in your browser. No sign-in, no installs. Progress saves locally on your device, so you can close the tab and pick up where you left off later.",
  },
  labs: [
    {
      title: "Security Teaching Toolkit",
      topic: "MSIT 643 · Security Mechanisms",
      blurb:
        "An interactive encryption and firewall playground built for a Lecture 7 teaching demo: symmetric vs. asymmetric encryption (with a mailbox-slot and a paint-mixing Diffie-Hellman analogy), a click-and-drag firewall rule lab, and a Lecture 7-grounded quick reference sheet.",
      tags: ["Encryption", "Diffie-Hellman", "Firewalls", "MSIT 643"],
      href: "/security-teaching-toolkit.html",
    },
  ],

  /* ------------------------------------------------------------------ */
  /*  QUIZZES  —  the quiz hub at /quiz                                  */
  /*  Each entry becomes a card. Add a quiz by dropping a self-contained */
  /*  HTML file in /public and appending here (same idea as labs).       */
  /* ------------------------------------------------------------------ */
  /*  Every text here is [English, Tagalog, Taglish].                    */
  quizPage: {
    kicker: ["Not sure yet? Start here", "Hindi pa sigurado? Magsimula rito", "Hindi pa sure? Start here"],
    heading: ["Find Your Path", "Hanapin ang Landas Mo", "Hanapin ang Path Mo"],
    intro: [
      "Three quick quizzes to help you decide. No sign-up, instant result. Two for students still choosing where to study, one for those already headed into IT.",
      "Tatlong maikling pagsusulit para matulungan kang magpasya. Hindi kailangang magparehistro, at makikita agad ang resulta. Dalawa para sa namimili pa ng papasukan, isa para sa papunta na sa IT.",
      "Tatlong quick quiz para matulungan kang mag-decide. Walang sign-up, instant ang result. Dalawa para sa namimili pa ng papasukan, isa para sa papunta na sa IT.",
    ],
    start: ["Start quiz", "Simulan", "Start quiz"],
    note: [
      "There are no right or wrong answers. These are only guides to give you a clear first step.",
      "Walang tama o mali. Gabay lang ang mga ito para may malinaw kang unang hakbang.",
      "Walang tama o mali. Guide lang ang mga ito para may malinaw kang first step.",
    ],
  },
  /*  Free reviewers under the quiz cards (/quiz/#reviewers). PDFs are in  */
  /*  /public/downloads, page previews in /public/reviewers. The IT quiz   */
  /*  Networking result (public/it-path-quiz.html) links the same files.   */
  quizReviewers: {
    kicker: ["Free download", "Libreng download", "Free download"],
    heading: ["Free networking reviewers", "Mga libreng reviewer sa networking", "Free networking reviewers"],
    intro: [
      "Short notes, office tickets, and paper labs. No sign-up. The PDFs are in English.",
      "Maiikling paliwanag, mga problema sa opisina, at mga pagsasanay sa papel. Hindi kailangang magparehistro. Nasa Ingles ang mga PDF.",
      "Short notes, office tickets, at paper labs. Walang sign-up. English ang mga PDF.",
    ],
    button: ["Download PDF", "I-download ang PDF", "I-download ang PDF"],
    items: [
      {
        name: "The Office Network Reviewer: Basics",
        badge: ["Start here", "Magsimula rito", "Start here"],
        audience: ["Taking a networking subject?", "May subject ka sa networking?", "May networking subject ka?"],
        blurb: [
          "For college students and anyone new to networking. No experience needed.",
          "Para sa mga nasa kolehiyo at sa mga bago sa networking. Hindi kailangan ng karanasan.",
          "Para sa college students at sa mga bago sa networking. No experience needed.",
        ],
        facts: [
          ["42 pages", "42 pahina", "42 pages"],
          ["10 topics", "10 paksa", "10 topics"],
          ["5 paper labs", "5 pagsasanay sa papel", "5 paper labs"],
        ],
        size: "1.3 MB",
        note: null,
        cover: "/reviewers/reviewer-basics.png",
        file: "/downloads/Office-Network-Reviewer-Basics.pdf",
      },
      {
        name: "The Office Network Reviewer",
        badge: null,
        audience: ["Starting your CompTIA Network+ review?", "Magsisimula ka nang mag-review para sa CompTIA Network+?", "Magre-review ka na for CompTIA Network+?"],
        blurb: [
          "All 5 exam domains (N10-009), from zero. New to networking? Read Basics first.",
          "Lahat ng 5 bahagi ng exam (N10-009), mula sa simula. Bago sa networking? Basahin muna ang Basics.",
          "Lahat ng 5 exam domains (N10-009), from zero. Bago sa networking? Basahin muna yung Basics.",
        ],
        facts: [
          ["62 pages", "62 pahina", "62 pages"],
          ["25 topics", "25 paksa", "25 topics"],
          ["5 paper labs", "5 pagsasanay sa papel", "5 paper labs"],
        ],
        size: "2.3 MB",
        note: "Not affiliated with or endorsed by CompTIA.",
        cover: "/reviewers/reviewer-full.png",
        file: "/downloads/Office-Network-Reviewer-Full.pdf",
      },
    ],
  },
  quizFollow: {
    heading: ["Follow Sir Vantes", "Sundan si Sir Vantes", "I-follow si Sir Vantes"],
    text: [
      "Free IT lessons and real job numbers in Taglish.",
      "Libreng aralin sa IT at totoong numero tungkol sa trabaho.",
      "Free IT lessons at totoong job numbers, in Taglish.",
    ],
    links: [
      { label: "Facebook", icon: "facebook", href: "https://www.facebook.com/sirvantes.fb" },
      { label: "TikTok", icon: "tiktok", href: "https://www.tiktok.com/@sirvantes.tt" },
      { label: "YouTube", icon: "youtube", href: "https://www.youtube.com/@ytsirvantes?sub_confirmation=1" },
      { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/sirvantes.ig" },
    ],
  },
  quizzes: [
    {
      title: ["Which of the 4 paths fits you?", "Alin sa 4 na landas ang bagay sa'yo?", "Alin sa 4 na path ang bagay sa'yo?"],
      audience: [
        "For anyone choosing between TESDA, DTS, Ladderized, or College",
        "Para sa namimili sa TESDA, DTS, Ladderized, o Kolehiyo",
        "Para sa namimili sa TESDA, DTS, Ladderized, o College",
      ],
      blurb: [
        "TESDA NC, Dual Training System, Ladderized Program, or College Diploma: each has a different speed, cost, and destination. Answer 6 questions and get a suggestion, with the official links where you can check.",
        "TESDA NC, Dual Training System, Ladderized Program, o diploma sa kolehiyo: magkakaiba ang bilis, gastos, at patutunguhan. Sagutin ang 6 na tanong para sa mungkahi, kasama ang mga opisyal na link na puwede mong tingnan.",
        "TESDA NC, Dual Training System, Ladderized Program, o College Diploma: iba-iba ang bilis, gastos, at destination. Sagutin ang 6 questions at makakuha ng suggestion, kasama ang official links kung saan ka pwedeng mag-check.",
      ],
      tags: [
        ["4 pathways", "4 na landas", "4 na path"],
        ["TESDA · DTS · Ladderized · College", "TESDA · DTS · Ladderized · Kolehiyo", "TESDA · DTS · Ladderized · College"],
        ["6 questions", "6 na tanong", "6 questions"],
      ],
      href: "/pathways-quiz.html",
    },
    {
      title: ["Which course is for you?", "Anong kurso ang para sa'yo?", "Anong course ang para sa'yo?"],
      audience: ["For incoming college students", "Para sa mga papasok ng kolehiyo", "Para sa incoming college students"],
      blurb: [
        "Not sure which course to take? Answer 8 questions and get a suggestion: BSIT, BSCS, BSIS, BSCpE, Data Science, and more. There are no right or wrong answers.",
        "Hindi pa sigurado kung anong kurso ang kukunin? Sagutin ang 8 tanong at bibigyan ka namin ng mungkahi: BSIT, BSCS, BSIS, BSCpE, Data Science, at iba pa. Walang tama o mali.",
        "Hindi pa sure kung anong course ang kukunin? Sagutin ang 8 questions at bibigyan ka namin ng suggestion: BSIT, BSCS, BSIS, BSCpE, Data Science, at iba pa. Walang tama o mali.",
      ],
      tags: [
        ["Course finder", "Paghahanap ng kurso", "Course finder"],
        ["Senior high → college", "Senior high → kolehiyo", "Senior high → college"],
        ["8 questions", "8 tanong", "8 questions"],
      ],
      href: "/course-quiz.html",
    },
    {
      title: ["Which IT path fits you?", "Anong sangay ng IT ang bagay sa'yo?", "Anong IT path ang bagay sa'yo?"],
      audience: ["For future IT pros", "Para sa mga gustong magtrabaho sa IT", "Para sa future IT pros"],
      blurb: [
        "Going into IT or already studying it? Find out which branch fits you: Support, Networking, Security, Data, or Web/Dev, with real salaries in the Philippines.",
        "Papasok ka ba sa IT o nag-aaral na nito? Alamin kung aling sangay ang bagay sa'yo: Support, Networking, Security, Data, o Web/Dev, kasama ang totoong sahod sa Pilipinas.",
        "Papasok ka na ba sa IT o nag-aaral na? Alamin kung aling branch ang bagay sa'yo: Support, Networking, Security, Data, o Web/Dev, kasama ang totoong sahod sa PH.",
      ],
      tags: [
        ["IT specialization", "Mga sangay ng IT", "IT specialization"],
        ["Career path", "Landas sa trabaho", "Career path"],
        ["6 questions", "6 na tanong", "6 questions"],
      ],
      href: "/it-path-quiz.html",
    },
  ],

  /* ------------------------------------------------------------------ */
  /*  1. HERO                                                            */
  /* ------------------------------------------------------------------ */
  hero: {
    // Small label above the name.
    eyebrow: "IT Instructor · Researcher · AI Automation",
    name: "Joshua Cervantes",
    // Nate-style big headline. `headlineAccent` is the word shown in the
    // brand color, placed after `headline`.
    headline: "IT, taught from the",
    headlineAccent: "field",
    // Proof numbers shown above the headline.
    stats: [
      { value: "4.9M+", label: "social media views on my IT advice and lessons" },
      { value: "6 yrs", label: "enterprise IT experience" },
      { value: "NET25", label: "national TV resource person" },
    ],
    // The one-line positioning statement that speaks to BOTH audiences.
    tagline:
      "IT Instructor and Industry Practitioner. I teach networking, security, and systems from 6 years in the field, not from a textbook.",
    // One short line under the headline (Nate-style).
    subtext:
      "I teach networking, security, and systems from real enterprise work, and I build AI automations on the side.",
    // Small credential line above the headline: where you teach and study.
    credentials: "IT Instructor at ACLC Baliuag · MSIT at PUP · 6 yrs enterprise IT",
    // The three small cards under the hero photo (replace the old stats row).
    cards: {
      video: {
        label: "Popular video",
        title: "What is BSIT?",
        meta: "127K views on Facebook",
        href: "/blog/what-is-bsit-philippines-2026/",
        image: "https://i.ytimg.com/vi/53fpopulFgM/mqdefault.jpg", // always the live YouTube thumbnail
      },
      numbers: { label: "My channels", value: "4.9M+", sub: "views · 34.6K followers", href: "/#channels" },
      achievement: { label: "As seen on", value: "NET25", sub: "national TV guest on AI", href: "/#featured" },
    },
    // Call-to-action buttons.
    // Hero portrait: face bank #9 in a navy suit and white shirt (Gemini
    // edit, 2026-12-21), background removed. Square, 1024 x 1024, transparent.
    // The blue glow and bottom fade are added in components/Hero.tsx.
    // Same photo with its charcoal background: /media/hero-headshot.jpg.
    // Previous heroes kept at /media/hero-suit.jpg and /media/hero-blue.jpg.
    // Formal portrait at /media/hero-portrait.jpg (used for SEO + blog avatar).
    photo: "/media/hero-headshot-cutout.webp",
    photoAlt: "Joshua Cervantes smiling, in a navy suit and white shirt",
    // The three "doors": one per audience. The first one is the main button.
    doors: [
      { label: "Hire me to teach", href: "/teaching-record/" },
      { label: "Automate my business", href: "/#automation" },
      { label: "I'm a student", href: "/labs/" },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  TERMINAL  —  content revealed by the interactive terminal          */
  /*  (desktop only). `ls` lists these "files"; `cat <name>` prints them. */
  /* ------------------------------------------------------------------ */
  terminal: {
    // One-line bio printed by the `whoami` command.
    whoami:
      "joshua: IT Support & Operations (6 yrs) → IT instructor (ACLC), MSIT student at PUP. Bilingual EN/Tagalog.",
    // The "files" the terminal exposes. The `name` is what users type after
    // `cat`. Use \n inside body strings to create new lines.
    files: [
      {
        name: "about.txt",
        body:
          "Joshua Cervantes\n6 years of hands-on enterprise IT (Support + Operations).\nNow IT faculty at ACLC Baliuag and an MSIT student at PUP.\nI bring the field into the classroom: real incidents, real fixes, real systems.",
      },
      {
        name: "skills.json",
        // Printed as-is, so it's formatted to look like JSON.
        body:
          '{\n  "networking": ["TCP/IP", "OSI", "VLANs", "Routing", "Cisco Packet Tracer"],\n  "systems":    ["Active Directory", "Windows Server", "Group Policy"],\n  "security":   ["Hardening", "Endpoint", "Security Fundamentals"],\n  "cloud":      ["Azure fundamentals", "Oracle Cloud fundamentals"],\n  "scripting":  ["PowerShell", "Bash"]\n}',
      },
      {
        name: "certs.md",
        body:
          "# Certifications\n- CompTIA A+ (2025)\n- CompTIA Network+ (2026)\n- CompTIA IT Operations Specialist, CIOS (2026)\n- Google IT Support Professional (2023)\n- Google Data Analytics Professional (2022)\n- Master in Information Technology, PUP Open University (in progress)\n- BS Information Technology, Bulacan State University, Bustos (2019)",
      },
      {
        name: "contact.txt",
        body:
          "email:    yt.sirvantes@gmail.com\nyoutube:  youtube.com/@ytsirvantes\ntiktok:   tiktok.com/@sirvantes.tt\nlinkedin: linkedin.com/in/joshuacruzcervantes",
      },
    ],
    // A "directory" listed by `ls` — typing `cat projects/` hints to scroll.
    directories: ["projects/"],
  },

  /* ------------------------------------------------------------------ */
  /*  2. ABOUT                                                           */
  /* ------------------------------------------------------------------ */
  about: {
    heading: "Six years in the field. Now in the classroom.",
    // The small accent label above the big heading (adds variety per section).
    kicker: "About",
    // Big proof numbers under the heading (same style as the hero stats).
    stats: [
      { value: "6 yrs", label: "enterprise IT support and ops" },
      { value: "80+", label: "workstations deployed" },
      { value: "99.9%", label: "system uptime maintained" },
      { value: "92%", label: "first-contact resolution" },
    ],
    // Career timeline chart. Dates come from the Teaching Record.
    // "point: true" = only the year is known (drawn as a dot).
    // end: null = still there today.
    timeline: [
      { label: "PLDT", role: "Network OJT", start: "2019", point: true },
      { label: "Smart Communications", role: "Operational Analyst", start: "2020-06", end: "2023-04" },
      { label: "Intellicare", role: "IT Support", start: "2023-04", end: "2026-05" },
      { label: "ACLC Baliuag", role: "IT Instructor", start: "2026-07", end: null },
    ],
    // Short bio shown next to the skills list.
    bio: [
      "Before I ever taught, I kept enterprise systems, networks, and end users running. Now I teach it, so students learn how a concept plays out in a live environment, why it matters, and where it breaks.",
      "I teach bilingually in English and Tagalog, from first-timers on the command line to students preparing for industry certifications.",
    ],
    // Your photo lives at /public/profile.jpg.
    photo: "/profile.jpg",
    photoAlt: "Portrait of Joshua Cervantes",
    // Each string is a paragraph.
    paragraphs: [
      "I spent six years on the front lines of enterprise IT, doing Support and Operations, keeping systems, networks, and end users running. I've deployed and managed fleets of workstations, defended uptime, and dealt with the kind of messy, real-world problems that never show up in a textbook.",
      "Now I teach it. I'm an IT instructor at ACLC Baliuag, while taking my Master in Information Technology at PUP. What makes me a strong instructor isn't theory, it's that I've actually done the work. I can show students how a concept plays out in a live environment, why it matters, and where it breaks.",
      "I teach bilingually in English and Tagalog, and I've worked with learners at every level, from absolute beginners touching a command line for the first time to students preparing for industry certifications.",
    ],
    // Small highlight chips shown next to the photo.
    highlights: [
      "6 years enterprise IT",
      "Support + Operations",
      "Bilingual EN / Tagalog",
      "All learner levels",
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  3. TEACHING  —  sells the academe pivot                            */
  /* ------------------------------------------------------------------ */
  teaching: {
    heading: "I teach the subjects I've lived.",
    kicker: "Teaching",
    intro:
      "Field stories, live demos, and hands-on labs.",
    stats: [
      { value: "8", label: "college IT subjects taught so far" },
      { value: "2", label: "colleges taught at so far" },
      { value: "100%", label: "own syllabi, labs, and exams" },
      { value: "EN / TL", label: "bilingual delivery" },
    ],
    // "This term" chart: current ACLC subjects grouped by area.
    termLoad: [
      { area: "Networking", subjects: ["DCN1", "DCN3"] },
      { area: "Security", subjects: ["IAS2"] },
      { area: "Operating systems", subjects: ["POSA"] },
    ],
    // Photos from a live teaching demo. Drop images in /public/teaching/ and
    // update the src/alt below. Keep alt text descriptive for accessibility.
    gallery: {
      heading: "Live teaching demo",
      caption:
        "Delivering a live IT lesson in a computer lab: slides and whiteboard.",
      images: [
        {
          src: "/teaching/teaching-demo-1.jpg",
          alt: "Joshua Cervantes presenting a network security lesson with slides in a computer lab",
        },
        {
          src: "/teaching/teaching-demo-2.jpg",
          alt: "Joshua Cervantes explaining a concept at the whiteboard during a live teaching demo",
        },
        {
          src: "/teaching/teaching-demo-3.jpg",
          alt: "Joshua Cervantes explaining a lesson in front of the whiteboard in a computer lab",
        },
      ],
    },
    // Subjects/courses you teach. `icon` picks one of the line icons drawn in
    // components/Teaching.tsx — valid values: "network", "hardware",
    // "security", "code". (If you add a new subject, reuse one of these.)
    subjects: [
      {
        icon: "network",
        title: "Data Communications & Networking",
        detail:
          "OSI & TCP/IP, subnetting, routing & switching, and VLANs, with hands-on Cisco Packet Tracer labs. Taught as DCN1 and DCN3.",
      },
      {
        icon: "code",
        title: "Web & Application Development",
        detail:
          "Full-stack foundations: HTML, CSS, JavaScript, the DOM, PHP, MySQL, and OOP with data structures. Taught as Advanced OOP (AOOP).",
      },
      {
        icon: "security",
        title: "Information Assurance & Security",
        detail:
          "Core security concepts, threats, hardening, and IT audit and control, with live classroom demos. Taught as IAS2 and the IS elective.",
      },
      {
        icon: "hardware",
        title: "Systems & Platform Technologies",
        detail:
          "Platforms and operating systems, hardware and computer systems servicing aligned to CompTIA A+, and Living in the IT Era for first-years.",
      },
    ],
    // The YouTube call-out card.
    youtube: {
      channelName: "Sir Vantes",
      channelUrl: "https://www.youtube.com/@ytsirvantes",
      tiktokUrl: "https://www.tiktok.com/@sirvantes.tt",
      // Your channel ID (starts with "UC..."), used to build the "uploads"
      // playlist embed below so the preview always shows your latest video
      // with zero manual updates. Find it via a channel-ID lookup tool, or
      // view page source on your channel and search for "externalId".
      channelId: "UCVltEiWbsqnMqarwjEK7iAw",
      // Optional: paste a specific YouTube video ID to pin one video instead
      // of always showing the latest upload. Find it in the video URL after
      // "v=" (e.g. dQw4w9WgXcQ). Leave "" to auto-show the newest upload.
      demoVideoId: "",
      blurb:
        "Watch a live teaching demo and see how I break down complex IT topics into clear, practical lessons.",
    },
    // The TikTok call-out card. Uses TikTok's official "Creator Profile
    // Embed" widget, which auto-updates with your live follower count and
    // your 10 most recent videos — no manual updates needed here either.
    tiktok: {
      handle: "sirvantes.tt",
      profileUrl: "https://www.tiktok.com/@sirvantes.tt",
      blurb:
        "Helping senior high students pick the right course and IT students figure out their next move, straight talk, no sugarcoating. New clips every week.",
    },
  },

  /* ------------------------------------------------------------------ */
  /*  4. TECHNICAL SKILLS                                                */
  /* ------------------------------------------------------------------ */
  skills: {
    heading: "Technical Skills",
    kicker: "What I work with",
    intro:
      "Six years of doing, not just knowing. Grouped by domain: these are tools and systems I've worked with hands-on in production environments.",
    // Headline metrics shown as a stat strip.
    metrics: [
      { value: "99.9%", label: "System uptime maintained" },
      { value: "92%", label: "First-contact resolution" },
      { value: "80+", label: "Workstations deployed" },
    ],
    // Skill groups. Each group is a category with a list of tags.
    groups: [
      {
        category: "Networking",
        items: ["TCP/IP", "OSI Model", "Subnetting", "Routing & Switching", "VLANs", "Cisco Packet Tracer", "DNS / DHCP"],
      },
      {
        category: "Systems & Active Directory",
        items: ["Windows Server", "Active Directory", "Group Policy", "User & Access Management", "Backup & Recovery"],
      },
      {
        category: "Security",
        items: ["Endpoint Security", "Hardening", "Security Fundamentals", "Incident Response", "Patch Management"],
      },
      {
        category: "Operating Systems",
        items: ["Windows", "Linux", "macOS", "Command Line"],
      },
      {
        category: "Programming & Scripting",
        items: ["PowerShell", "Bash", "C / C++", "C#", "Java", "PHP", "SQL"],
      },
      {
        category: "Cloud",
        items: ["Microsoft Azure fundamentals", "Oracle Cloud Infrastructure", "Cloud Fundamentals"],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  5. PROJECTS / LABS  —  edit these 3 placeholders with real work    */
  /* ------------------------------------------------------------------ */
  projects: {
    heading: "Tools I build for my students.",
    kicker: "Projects & Labs",
    intro:
      "A browser lab and classroom systems. No sign-in, no installs, all free.",
    stats: [
      { value: "1", label: "interactive browser lab" },
      { value: "3", label: "career path quizzes" },
      { value: "2", label: "free networking reviewers" },
      { value: "₱0", label: "cost to students" },
    ],
    // Put images at /public/projects/<file> (see README). Set link to "" to
    // hide the link button on a card.
    items: [
      {
        title: "Security Teaching Toolkit",
        description:
          "An interactive encryption and firewall playground built for a live lecture: symmetric vs. asymmetric encryption with a paint-mixing Diffie-Hellman analogy, plus a click-and-drag firewall rule lab.",
        tags: ["Encryption", "Diffie-Hellman", "Firewalls"],
        image: "/projects/placeholder-2.svg",
        link: "/security-teaching-toolkit.html",
      },
      {
        title: "Classroom Reference Build",
        description:
          "A full-stack reference website (HTML, CSS, JavaScript, PHP, MySQL) built as the worked answer for my Advanced OOP and Data Structures course, with deliberately broken copies and an auditor script for student defect-hunting.",
        tags: ["PHP", "MySQL", "Full-stack", "Teaching"],
        image: "/projects/classroom-build.png",
        link: "",
      },
      {
        title: "Instructor Attendance & Grading System",
        description:
          "The reusable attendance and grading machinery I built and used across two colleges: spreadsheet-based, low-infrastructure by design, and built to produce accreditation evidence as a byproduct of normal teaching.",
        tags: ["Google Sheets", "Automation", "Operations"],
        image: "/projects/grading-system.png",
        link: "",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  SECOND BRAIN  —  Claude x Obsidian. The graph is generated from the */
  /*  real vault (public/data/brain-graph.json, numbers only, the private */
  /*  folder excluded). Update the stats when you regenerate the graph.   */
  /* ------------------------------------------------------------------ */
  secondBrain: {
    kicker: "How I work",
    heading: "Claude × Obsidian: my second brain.",
    intro:
      "Every lesson, lab, research note, and video idea lives in one Obsidian vault. Claude works inside it with me: it reads the notes, drafts from them, links new ideas to old ones, and runs a weekly audit that keeps the whole graph clean.",
    stats: [
      { value: "1,762", label: "notes in the vault" },
      { value: "2,560", label: "links between notes" },
      { value: "996", label: "connected notes in the graph" },
      { value: "Weekly", label: "vault audit run by Claude" },
    ],
    points: [
      { title: "Capture", detail: "Lessons, research, and ideas land in the vault as plain Markdown notes." },
      { title: "Connect", detail: "Claude links each new note to related ones, so ideas build on each other." },
      { title: "Create", detail: "Syllabi, labs, quizzes, and this website are drafted from the vault with Claude." },
    ],
    note: "Live structure of my real vault. Note titles are hidden for privacy.",
  },

  /* ------------------------------------------------------------------ */
  /*  AUTOMATION  —  the real n8n workflow "SV comment inbox" (published, */
  /*  runs on Josh's Mac). Numbers counted from the inbox it writes       */
  /*  (PKM areas/02-content/04-analytics/sv-inbox), 2026-11-22 to 11-30.  */
  /* ------------------------------------------------------------------ */
  automation: {
    kicker: "How I automate",
    heading: "n8n reads my comments, so I can answer the ones that matter.",
    intro:
      "A live n8n workflow checks my YouTube and Facebook comments every 5 minutes. AI sorts each one, and I only get pinged for real questions and pushback.",
    image: "/media/n8n-sv-comment-inbox.jpg",
    imageAlt: "The SV comment inbox workflow in n8n: schedule trigger, YouTube and Facebook comment fetchers, a Gemini sorter, the inbox file, Telegram alerts, and a twice-daily digest",
    stats: [
      { value: "439", label: "comments sorted by AI since Nov 22" },
      { value: "66%", label: "skipped automatically (praise, tags, spam)" },
      { value: "132", label: "flagged for my reply" },
      { value: "5 min", label: "between checks, 24/7" },
    ],
    steps: [
      { title: "Trigger", detail: "Runs every 5 minutes, plus a 7 AM and 8 PM digest." },
      { title: "Collect", detail: "Pulls new YouTube and Facebook comments, including long threads." },
      { title: "De-duplicate", detail: "Drops comments already in the inbox, so nothing is handled twice." },
      { title: "AI sorts", detail: "Gemini labels each one: QUESTION, DEFEND (pushback), or SKIP." },
      { title: "Act", detail: "Writes the inbox, then one Telegram message with what needs me. Quiet from 11 PM to 7 AM." },
    ],
    otherBuildsHeading: "Other things I have built in n8n",
    otherBuilds: [
      "Form to Google Sheet to email",
      "Grade import with a summary email",
      "Attendance alerts on a schedule",
      "AI feedback drafts for student work",
      "An AI agent that answers review-center inquiries",
      "A \"comment a word, get a DM\" bot",
      "Telegram deadline reminders",
      "An error watcher for every workflow",
    ],
    cta: { label: "Automate my business", href: "/#automation" },
  },

  /* ------------------------------------------------------------------ */
  /*  6. CERTIFICATIONS                                                  */
  /* ------------------------------------------------------------------ */
  certifications: {
    heading: "Certified, and still learning.",
    kicker: "Credentials",
    intro: "",
    stats: [
      { value: "5", label: "industry certifications" },
      { value: "BSIT", label: "Bulacan State University" },
      { value: "MSIT", label: "PUP, in progress" },
    ],
    // status: "done" shows a checkmark, "progress" shows an in-progress badge.
    items: [
      { name: "CompTIA A+", issuer: "CompTIA", year: "2025", status: "done" },
      { name: "CompTIA Network+", issuer: "CompTIA", year: "2026", status: "done" },
      { name: "CompTIA IT Operations Specialist (CIOS)", issuer: "CompTIA", year: "2026", status: "done" },
      { name: "Google IT Support Professional", issuer: "Google", year: "2023", status: "done" },
      { name: "Google Data Analytics Professional", issuer: "Google", year: "2022", status: "done" },
      { name: "BS Information Technology", issuer: "Bulacan State University, Bustos", year: "2019", status: "done" },
      { name: "Master in Information Technology", issuer: "PUP Open University", year: "", status: "progress" },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  COMPTIA CERTS  -  3D "character select" cards (CertModels.tsx).    */
  /* ------------------------------------------------------------------ */
  comptia: {
    heading: "CompTIA certs",
    kicker: "Certifications",
    intro: "Two earned, one in progress. Drag a model to spin it.",
    // status: "earned" moves and has color, "studying" is grey, chained and still.
    // badgeUrl: paste the public Credly badge link and the card becomes clickable.
    // While it is empty, badgeNote shows instead (leave both empty for nothing).
    badgeLabel: "View badge on Credly",
    items: [
      { model: "aplus", short: "A+", name: "CompTIA A+", status: "earned", badge: "Earned 2025", detail: "Hardware, operating systems, and support", badgeUrl: "https://www.credly.com/badges/4bfe62f6-b916-4601-a2d3-6d767c6e2743", badgeNote: "", alt: "3D clear glass hexagon award with A+ in red letters, beside a small PC cabled to a printer" },
      { model: "netplus", short: "Net+", name: "CompTIA Network+", status: "earned", badge: "Earned 2026", detail: "Networking, N10-009", badgeUrl: "https://www.credly.com/badges/00e353e7-ab61-4754-8a94-3c03204b4ece", badgeNote: "", alt: "3D clear glass round award with Net+ in red letters, behind a patch panel and network switch joined by patch cords" },
      { model: "secplus", short: "Sec+", name: "CompTIA Security+", status: "studying", badge: "Studying now", detail: "In progress, preparing for the exam", badgeUrl: "", badgeNote: "", alt: "Grey 3D shield award labeled Sec+, chained and padlocked, with a key and a small firewall" },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  7. CONTACT                                                         */
  /* ------------------------------------------------------------------ */
  contact: {
    heading: "Get in Touch",
    intro:
      "Teaching roles, projects, partnerships, and student questions: send me an email.",
    // Only the business email is public (Josh, 2026-12-30).
    email: "yt.sirvantes@gmail.com",
    // Shown in Contact, each with its label.
    emails: [
      { label: "Email", address: "yt.sirvantes@gmail.com" },
    ],
    // For brand deals, sponsorships, and automation projects.
    businessEmail: "yt.sirvantes@gmail.com",
    // Pre-fills the email subject line when someone clicks your address.
    emailSubject: "Hello Joshua: Teaching / IT Opportunity",
    // One button per audience; each pre-fills its own subject line.
    subjects: [
      { label: "Teaching role", subject: "Teaching Opportunity: Joshua Cervantes", to: "business" },
      { label: "Automation project", subject: "Automation Project Inquiry", to: "business" },
      { label: "Brand or partnership", subject: "Partnership Inquiry: Sir Vantes", to: "business" },
      { label: "Student question", subject: "Question from a Student", to: "business" },
    ],
    // Social links now live in the shared top-level `socials` list above.
  },

  /* ------------------------------------------------------------------ */
  /*  WORK WITH ME  —  /work-with-me. AI automation services.            */
  /*  PLACEHOLDER: fill in real services and case studies once built.    */
  /*  Prices intentionally left out until rates are decided.             */
  /* ------------------------------------------------------------------ */
  workWithMe: {
    kicker: "Work with me",
    heading: "AI Automation",
    status: "In development",
    intro:
      "I build AI automation workflows that take repetitive work off your plate, using n8n and AI agents. This page is being built: services and case studies are coming soon.",
    servicesHeading: "Services",
    services: [
      {
        title: "Workflow Automation",
        detail: "Connect the apps you already use and let routine tasks run on their own. Details coming soon.",
      },
      {
        title: "AI Agents & Assistants",
        detail: "AI that answers, sorts, and drafts for you, built around your actual process. Details coming soon.",
      },
      {
        title: "Process Audit",
        detail: "A review of where your time goes and what is worth automating first. Details coming soon.",
      },
    ],
    caseStudiesHeading: "Case studies",
    caseStudies: [
      { title: "Case study coming soon", detail: "Problem, the workflow I built, and the result in hours saved." },
      { title: "Case study coming soon", detail: "Problem, the workflow I built, and the result in hours saved." },
    ],
    ctaHeading: "Have a process you want automated?",
    ctaText: "Send a short description of the task and the tools you use. I will reply with whether it can be automated.",
    ctaLabel: "Email me about a project",
    emailSubject: "Automation Project Inquiry",
  },

  /* ------------------------------------------------------------------ */
  /*  TEACHING RECORD  —  /teaching-record. The academic / hiring-panel  */
  /*  evidence page (BSU-oriented). Edit any text here.                  */
  /* ------------------------------------------------------------------ */
  teachingRecord: {
    kicker: "For program chairs & hiring panels",
    heading: "Teaching Record",
    intro:
      "A reference profile of my appointments, credentials, and the instructional materials I build. I came to teaching after six years in the field, and I prepare my own syllabi, semester programs, laboratory manuals, and examinations.",

    credentials: [
      {
        title: "Master of Science in Information Technology",
        org: "Polytechnic University of the Philippines",
        note: "In progress, 9 units completed. 2026 to present.",
      },
      {
        title: "Bachelor of Science in Information Technology",
        org: "Bulacan State University, Bustos Campus",
        note: "2019.",
      },
    ],

    certifications: [
      "CompTIA Network+ (N10-009) (2026)",
      "CompTIA A+ (2025)",
      "CompTIA IT Operations Specialist, CIOS stackable certification (2026)",
      "Google IT Support Professional Certificate (2023)",
      "Google Data Analytics Professional Certificate (2022)",
    ],

    appointments: [
      {
        role: "Part-Time Instructor",
        org: "ACLC College of Baliuag, Bulacan",
        period: "July 2026 to present",
        summary:
          "Four tertiary IT subjects under the BS Information Technology program.",
        subjects: [
          "Data Communications and Networking 1 (DCN1)",
          "Data Communications and Networking 3 (DCN3)",
          "Information Assurance and Security 2 (IAS2)",
          "Principles of Operating Systems and its Applications (POSA)",
        ],
        note:
          "Prepared the complete course package for each subject: semester program, laboratory manual, and all four major examinations, following the institutional LMS and the prescribed BSIT curriculum outcomes. Networking is delivered through Cisco Packet Tracer and Cisco Networking Academy material; security through live demonstrations. I lecture bilingually for mixed-ability sections.",
      },
      {
        role: "Full-Time Instructor",
        org: "Richwell Colleges, Incorporated, Plaridel, Bulacan",
        period: "2026",
        summary:
          "Carried a full-time load of four subjects across nine sections in three degree programs. Served as a class adviser.",
        subjects: [
          "Advanced Object-Oriented Programming and Data Structures (IS313C), BS Information Systems",
          "Usability Engineering (IS313B), BS Information Systems",
          "IT Audit and Control (ISELECT313A), BS Information Systems",
          "Living in the IT Era (ELEC 113 and GEC ELECT 1s), BS Tourism Management and BS Civil Engineering",
        ],
        note:
          "I wrote the CHED-aligned syllabus for every offering and rebuilt Advanced OOP around a full-stack track (HTML, CSS, Bootstrap, JavaScript, PHP, MySQL), ending with data structures from first principles. Every graded activity can be completed on paper when the lab or internet is unavailable. Complete courses deployed to Google Classroom, including graded assessments, using Google Apps Script.",
      },
    ],

    experience: [
      {
        role: "Information Technology Support",
        org: "Asalus Corporation (Intellicare)",
        period: "April 2023 to May 2026",
        points: [
          "Resolved daily hardware and software incidents on Windows and Linux workstations, averaging 150+ tickets a month, most on first contact.",
          "Deployed and configured workstations to the security baseline; administered Active Directory, group policy, and user access.",
          "Took part in three OS and software migrations with the accompanying hardware refresh.",
        ],
      },
      {
        role: "Operational Analyst",
        org: "Smart Communications, Inc.",
        period: "June 2020 to April 2023",
        points: [
          "Monitored high-availability platforms on a 24-hour rotation; handled critical escalations within service levels.",
          "Coordinated the transfer of ISP circuits, surveillance, and biometric systems during an office relocation, with no service interruption.",
        ],
      },
      {
        role: "Network Systems Administration (On-the-Job Training)",
        org: "Philippine Long Distance Telephone Company (PLDT)",
        period: "2019",
        points: [],
      },
    ],

    materials: [
      "CHED-aligned syllabi, semester programs, and laboratory manuals for every subject I teach",
      "Six student self-study packs with answer keys (330 marks), each producible on paper with no lab and no internet",
      "Network+ N10-009 browser trainer and a Security Teaching Toolkit, both used in class; the toolkit is public on the Labs page",
      "A full-stack classroom reference build (HTML, CSS, JavaScript, PHP, MySQL) with a defect-hunting lab for Advanced OOP",
      "A reusable attendance and grading system used across two colleges, built to produce accreditation evidence as a byproduct",
      "Complete Google Classroom course deployments, including graded assessments, automated with Google Apps Script",
    ],

    media: [
      {
        title: "Resource Person, Kada Umaga",
        org: "NET25 live national television",
        period: "September 22, 2026",
        detail:
          "Invited as resource person for a live segment on super intelligent AI, about twenty minutes with the three hosts. I explained narrow AI, AGI, and superintelligence for a general audience, ran two live generative-AI demonstrations, and discussed which jobs are most and least exposed to automation. The hosts invited me back for future segments.",
      },
      {
        title: "Sir Vantes, Tagalog-language IT education channel",
        org: "Facebook, TikTok, and YouTube",
        period: "2026 to present",
        detail:
          "Free instructional content in Tagalog on IT certification and careers, reaching more than 4.9 million views and 34,000 followers as of December 2026. I also maintain this site, which hosts two free networking reviewers for self-study learners.",
      },
    ],
    publications: [
      {
        title:
          "Keeping the Class Online: A Thematic Review of Network Performance Optimization Trends for Reliable E-Learning, 2022 to 2026",
        venue:
          "MSIT 643, Advanced Operating Systems and Networking. Adviser: Assoc. Prof. Carlo Inovero.",
        type: "Review paper, IMRaD format",
        year: "2026",
        abstract:
          "Synchronous online learning has become a permanent fixture of higher education, yet its delivery depends on residential and campus networks that were never engineered for sustained real-time media. This paper reviews fifteen peer-reviewed studies published between 2022 and 2026 to establish how contemporary operating system and network technologies address the reliability gap in e-learning. The review is organized thematically across six themes, from quality-of-service measurement and software-defined networking to edge computing, adaptive video delivery, security as a performance determinant, and the digital divide. Three findings emerge: the literature has shifted decisively from static provisioning toward learned, predictive control; prioritization consistently outperforms capacity expansion, because the flow that fails in an online class is low-bandwidth and latency-sensitive rather than bandwidth-hungry; and a measurement gap persists between the optimization literature, validated in simulation, and the education literature, which measures learner outcomes. The paper closes by mapping these trends onto a diagnosed Philippine household failure case and recommending an intervention order for school network administrators.",
        pdf: "/research/Keeping-the-Class-Online.pdf",
      },
      {
        title:
          "Early Identification of At-Risk Students Using Attendance and Quiz Data: An Explainable Learning Analytics Model for Low-Infrastructure Philippine Higher Education Institutions",
        venue:
          "MSIT 632, Technology and Project Management. Individual research proposal, ACM format.",
        type: "Research proposal",
        year: "2026",
        abstract:
          "Students who fail a course usually show warning signs weeks before the final grade: missed classes, skipped quizzes and falling scores. Instructors in many Philippine higher education institutions see these signs too late because the records sit in separate attendance sheets, gradebooks and learning management systems. Most learning analytics research predicts at-risk students from rich LMS clickstream data collected in online or well-resourced settings, which does not match blended, low-infrastructure classrooms where LMS use is uneven. This proposal describes a quantitative, predictive study that will build and evaluate an explainable early warning model using only the two data sources such classrooms reliably have: attendance check-ins and quiz records. Logistic regression, decision tree, Random Forest and gradient boosting classifiers are compared at three checkpoints in the term, with recall as the primary metric and SHAP values used to explain each prediction. The expected output is a validated model and a weekly, printable risk list that tells the instructor which students to contact and why.",
        pdf: "/research/MSIT632-Research-Proposal-Cervantes.pdf",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  FOOTER                                                             */
  /* ------------------------------------------------------------------ */
  footer: {
    tagline: "Built and maintained by Joshua Cervantes.",
  },
} as const;

// A handy type export in case you want autocompletion elsewhere.
export type Content = typeof content;
