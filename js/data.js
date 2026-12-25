/*
  All site content lives in this file.
  To add a project: copy one entry in PROJECTS, change its fields, save. Nothing else to edit.

  Field guide for a project
  - id:          short, lowercase, hyphens only. Its case study opens at  #case-<id>
  - featured:    true shows a large card with a full case study; false shows it under "More projects"
  - order:       lower numbers come first
  - confirm:     text shown in a "To confirm" note while previewing; delete it once checked
  - approval:    text shown when someone else (a company, a team) must agree before you publish
  - film:        optional video with a poster, shown before the tour in the case study
  - images:      files in assets/img; give every image a real alt text
  - Anything in [square brackets] is a placeholder for you to fill in.
*/

window.SITE = {
  name: "Maysam Baradiya",
  role: "Flutter & Frontend Developer",
  location: "Palestine",
  summary:
    "Computer Science student at Hebron University. I build mobile and web apps with Flutter, Next.js, Firebase and Supabase, and I care about the parts that keep a project safe and reliable: security rules, tests and deployment.",
  url: "https://maysammb.github.io/", // change if you deploy elsewhere
  // Your photo: put the file in assets/img and write its path here. Leave "" to show the MB monogram.
  photo: { src: "assets/img/maysam.webp", alt: "Maysam Baradiya" },
  links: [
    { label: "GitHub", url: "https://github.com/MaysamMB" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/maysam-baradiya-589757347" },
    { label: "Email", url: "mailto:maysammbaradeah@gmail.com", text: "maysammbaradeah@gmail.com" },
    { label: "CV (PDF)", url: "assets/Maysam_Baradiya_CV.pdf" },
    { label: "Codeforces", url: "https://codeforces.com/profile/maysamMB" },
    { label: "AtCoder", url: "https://atcoder.jp/users/MaysamMB" }
  ],
  // Lines marked confirm are shown in preview with a "To confirm" note.
  about: [
    "I'm a Computer Science student at Hebron University working toward a junior Flutter or frontend developer role.",
    "From July to December 2026 I was a Flutter Developer Intern at Co.Te.De Technologies, working on a real team codebase with Riverpod and a Spring Boot backend.",
    "My latest client project is OSTAS Clinic, a booking and management system for a skincare clinic, built on Supabase with Row Level Security and a database rule that makes double booking impossible.",
    "I also created Wonderly, a bilingual home for four playable worlds, where I set the ideas and direction and Claude Code writes the code.",
    "Earlier, I led the backend, security, integration and deployment of Bousla, an AI-assisted learning platform my team built for Educathon 2026. That meant Firebase setup, security rules and their tests, Google sign-in, and getting every release out with the tests passing.",
    "I also build React Native apps with Expo and responsive websites, and I use Claude Code as a development assistant, reviewing everything it writes before it goes in."
  ]
};

window.SKILLS = [
  { group: "Mobile", items: ["Flutter", "Dart", "Riverpod", "React Native (Expo)"] },
  { group: "Web", items: ["Next.js", "JavaScript", "React", "Tailwind CSS", "HTML & CSS", "Arabic RTL layouts"] },
  { group: "Backend & cloud", items: ["Firebase Auth", "Cloud Firestore", "Firestore security rules", "Firebase Hosting", "App Check", "Firebase AI Logic (Gemini)", "Supabase (PostgreSQL, RLS, Edge Functions)", "pg_cron", "Brevo", "Cloudflare", "REST APIs with Dio", "PHP & MySQL"] },
  { group: "Quality & delivery", items: ["Automated tests", "Code review", "Merge conflict resolution", "GitHub Actions", "Git & GitHub"] },
  { group: "AI", items: ["Gemini integration", "RAG basics", "Python", "Claude Code (AI-assisted development)"] }
];

window.EXPERIENCE = [
  {
    title: "Flutter Developer Intern",
    org: "Co.Te.De Technologies",
    dates: "Jul 2026 to 10 Dec 2026",
    points: [
      "Worked with a team on a real product's Flutter codebase, using Riverpod and a Spring Boot backend.",
      "Built a to-do app with Riverpod, Dio and local storage at the start of the internship, deployed to GitHub Pages.",
      "Flutter frontend developer on the Staff Permissions feature, using Riverpod 3 and Dio."
    ]
  }
];

window.EDUCATION = [
  {
    title: "BSc in Computer Science",
    org: "Hebron University, Faculty of Technology",
    dates: "Aug 2023 to present",
    points: ["Specialization: Frontend Web & Mobile Development", "GPA 87.4, Dean's List for 4 semesters", "Graduation project: IoT network monitoring with graph neural networks (team project, in progress)"]
  }
];

// Certificates, newest first. "short" is the issuer's initials shown on the badge.
window.TRAINING = [
  { title: "Front-End Web Developer", org: "SEF Academy", short: "SEF", dates: "Jul 2025 to Apr 2026" },
  { title: "Advanced Problem Solving", org: "Gaza Sky Geeks", short: "GSG", dates: "Aug to Nov 2025" },
  { title: "Flutter Mobile App Development", org: "Al-Raja Company", short: "AR", dates: "2025" },
  { title: "AI Programming with Python and TensorFlow Nanodegree", org: "Udacity", short: "U", dates: "Jun to Nov 2024" },
  { title: "Intermediate Problem Solving", org: "Gaza Sky Geeks", short: "GSG", dates: "Jun to Oct 2024" }
];

// Competitions. "rank" is the big badge; "medal" picks its colour (gold, silver, bronze, blue). "case" links to a case study.
window.COMPETITIONS = [
  { rank: "3rd", medal: "bronze", title: "Educathon 2026", kind: "AI hackathon", where: "Hebron University", year: "2026", team: "Team G_Ai, with Bousla", case: "bousla" },
  { rank: "7th", medal: "blue", title: "IEEE RAG Hackathon", kind: "AI hackathon", where: "Bethlehem University", year: "Nov 2026", team: "Team G_AI, with Dalil", case: "dalil" },
  { rank: "7th", medal: "blue", title: "HebronCodeJam Qualifying", kind: "Programming contest", where: "HCJQ", year: "2026" },
  { rank: "2×", medal: "mint", title: "Palestinian Collegiate Programming Contest", kind: "ICPC-style contest", where: "PCPC", year: "2024 and 2025" }
];

// The animated numbers above the tabs.
window.COUNTERS = [
  { value: 4, label: "competitions" },
  { value: 5, label: "certificates" },
  { value: 200, suffix: "+", label: "problems solved" },
  { value: 4, label: "semesters on the Dean's List" }
];

window.PROJECTS = [
  {
    id: "ostas",
    featured: true,
    order: 1,
    tags: ["web"],
    title: "OSTAS Clinic",
    tagline: "A website and management system for a skincare and aesthetic clinic, with real appointment booking that never double-books.",
    kind: "Client project · Skincare & aesthetic clinic, Hebron",
    year: "2026",
    role: "Full-stack developer",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase (PostgreSQL)", "Row Level Security", "Edge Functions", "pg_cron", "Brevo", "Cloudflare", "Turnstile"],
    problem: [
      "The clinic has separate sections for men and women, each with its own doctor. Patients need to book the right doctor at a free time without clashing appointments, and the clinic needs one place for services, patient files and orders."
    ],
    solution: [
      "A calm, premium site in beige and gold, fully in Arabic (right to left) on phone, tablet and desktop.",
      "Patients pick a service, a doctor and a free time. The booking is saved with a unique reference number, and the system respects each service's length and the break between appointments, so two bookings can never overlap.",
      "Each section has its own doctor and WhatsApp number, and a ready confirmation message opens once the booking is saved.",
      "A protected admin dashboard manages appointments and their status, services, sections, prices and offers, working hours, site content and logo, with booking statistics.",
      "Each patient has a file with medical history, sessions and consultation forms per section, filled in online and reviewed by the doctor.",
      "A product shop with orders, delivery by area and payment by bank transfer.",
      "Email confirmations, cancellations and automatic reminders before each appointment, plus a notice to the doctor for every new booking. An FAQ, a privacy policy and search engine optimisation round it off."
    ],
    contribution: [
      {
        heading: "Data and security",
        items: [
          "Designed the PostgreSQL schema in Supabase with Row Level Security to protect patient data.",
          "Blocked double booking with a constraint in the database itself, buffer time included.",
          "Created bookings through an Edge Function with Turnstile spam protection, not by writing to the table from the browser."
        ]
      },
      {
        heading: "Automation",
        items: [
          "Sent confirmation, cancellation and reminder emails through Brevo.",
          "Scheduled reminders and retries with pg_cron.",
          "Built it to run entirely on free service plans at launch."
        ]
      },
      {
        heading: "Frontend",
        items: [
          "Built the Arabic (RTL) site with Next.js, TypeScript and Tailwind CSS as a static export hosted on Cloudflare.",
          "Built the admin dashboard, patient files and the shop."
        ]
      }
    ],
    results: [
      { value: "0", label: "double bookings possible: the database itself rejects overlapping appointments" },
      { value: "2", label: "clinic sections, each with its own doctor and WhatsApp number" },
      { value: "RTL", label: "fully Arabic, on phone, tablet and desktop" }
    ],
    notes: ["I built it with Claude Code as a development assistant and reviewed its changes."],
    links: [{ label: "Live site", url: "https://ostas-clinic.maysammbaradeah.workers.dev/" }],
    cover: { src: "assets/img/ostas-admin-appointments.webp", alt: "OSTAS admin dashboard in Arabic: a list of appointments with their status and the selected booking's details", w: 1000, h: 660 },
    images: [
      { src: "assets/img/ostas-booking-time.webp", alt: "Booking step 3 on a phone: pick a day and a free time, with a booking summary below", w: 390, h: 910 },
      { src: "assets/img/ostas-booking-details.webp", alt: "Booking step 4: name and WhatsApp number with validation and spam protection", w: 390, h: 1100 },
      { src: "assets/img/ostas-booking-success.webp", alt: "Booking confirmation with a unique reference number and a button to send the details by WhatsApp", w: 390, h: 750 },
      { src: "assets/img/ostas-admin-appointments.webp", alt: "Admin dashboard: appointments with filters, status badges and a details panel to confirm or cancel", w: 1000, h: 660, wide: true },
      { src: "assets/img/ostas-admin-hours.webp", alt: "Admin dashboard: weekly working hours for each doctor and closures that block new bookings", w: 1000, h: 771, wide: true },
      { src: "assets/img/ostas-admin-service.webp", alt: "Admin dashboard: editing a service with its duration and price for each doctor", w: 1000, h: 928, wide: true }
    ],
    tour: {
      caption: "Screenshots use made-up doctor and patient names and numbers.",
      tracks: [
        { id: "patient", label: "Patient", device: "phone", fit: "top", bg: "#FCF6F1", steps: [
          { src: "assets/img/ostas-booking-time.webp", w: 390, h: 910, alt: "Booking step 3 on a phone: pick a day and a free time, with a booking summary below", title: "Pick a day and a time", text: "After choosing a section, a service and a doctor, the patient picks a day and one of the doctor's free times. A summary of the booking follows them down the page." },
          { src: "assets/img/ostas-booking-details.webp", w: 390, h: 1100, alt: "Booking step 4: name and WhatsApp number with validation and spam protection", title: "Their details, checked", text: "The name and WhatsApp number are checked as they type, and Turnstile spam protection runs before the booking can be sent." },
          { src: "assets/img/ostas-booking-success.webp", w: 390, h: 750, alt: "Booking confirmation with a unique reference number and a button to send the details by WhatsApp", title: "Saved, with a reference number", text: "The booking is saved with a unique reference number and waits for the clinic to confirm it. One tap sends the details to the clinic on WhatsApp." }
        ] },
        { id: "admin", label: "Clinic admin", device: "browser", fit: "top", bg: "#FCF6F1", address: "ostas-clinic.maysammbaradeah.workers.dev", steps: [
          { src: "assets/img/ostas-admin-appointments.webp", w: 1000, h: 660, alt: "Admin dashboard: appointments with filters, status badges and a details panel to confirm or cancel", title: "Every appointment in one place", text: "Filters, status badges and a details panel where the clinic confirms or cancels a booking." },
          { src: "assets/img/ostas-admin-hours.webp", w: 1000, h: 771, alt: "Admin dashboard: weekly working hours for each doctor and closures that block new bookings", title: "Working hours and closures", text: "Weekly hours for each doctor, plus closures that block new bookings on those days." },
          { src: "assets/img/ostas-admin-service.webp", w: 1000, h: 928, alt: "Admin dashboard: editing a service with its duration and price for each doctor", title: "Services and prices", text: "Each service has its own length and a price for each doctor." }
        ] }
      ]
    },
    confirm: ""
  },

  {
    id: "wonderly",
    featured: true,
    order: 2,
    tags: ["web", "ai"],
    title: "Wonderly",
    titleAr: "وندرلي",
    tagline: "A bilingual home for four playable worlds: a 3D universe, a physics lab, a mystery game and interactive stories. All free, all in the browser.",
    kind: "Personal project · Creative digital brand",
    year: "2026",
    role: "Creator & creative director",
    stack: ["React", "TypeScript", "Three.js", "React Three Fiber", "Rapier", "GSAP", "Tailwind CSS", "Vite", "Web Audio", "Playwright", "Cloudflare Pages", "Claude Code"],
    problem: [
      "I wanted one place for ideas that don't fit in a single app: exploring, experimenting, solving and storytelling.",
      "Each idea needs its own look and rules, but a visitor should feel they are all part of the same brand, in Arabic as much as in English."
    ],
    solution: [
      "A portal with a door to each world. Every world is its own app with its own address, so one can change without touching the others.",
      "NEBULA is an invented 3D universe. Once the first level is finished, its planets open, each with its own inhabitants, rules and adventure.",
      "PHYSICS LAB lets you change gravity, drop objects, slow time down and read what the numbers say.",
      "THE LAST SIGNAL is a mystery game: a research station went silent, and you investigate through its old terminals.",
      "STORYVERSE holds two branching stories, one for children with Arabic narration and one for adults.",
      "Everything works in Arabic and English, right to left and left to right."
    ],
    contribution: [
      {
        heading: "Idea and direction",
        items: [
          "Came up with Wonderly and wrote the briefs for the portal and its four worlds.",
          "Chose the visual identity and kept the portal on it after comparing it with another palette.",
          "Set the direction of the children's story and chose its narrator's voice."
        ]
      },
      {
        heading: "Playing, reviewing, deciding",
        items: [
          "Reviewed each world and sent it back when something wasn't clear to a first-time player.",
          "Had NEBULA's invented names replaced with Arabic names that carry a meaning.",
          "Asked for an Arabic version of THE LAST SIGNAL and a short video that shows how to play it.",
          "Approved each world before it went public."
        ]
      },
      {
        heading: "Building with AI",
        items: [
          "Directed Claude Code, which wrote the code of the portal and the four worlds from my briefs and feedback."
        ]
      }
    ],
    results: [
      { value: "4", label: "worlds live and free to play" },
      { value: "2", label: "languages throughout: Arabic and English" },
      { value: "131", label: "lines of Arabic narration in the children's story" }
    ],
    notes: [
      "The code was written by Claude Code under my direction. The ideas, the choices and the final say are mine.",
      "The children's story is narrated by an AI voice (NVIDIA MagpieTTS).",
      "Checked in Chrome. The 3D worlds need a browser with WebGL."
    ],
    links: [
      { label: "Visit Wonderly", url: "https://wonderly-exe.pages.dev/?lang=en" },
      { label: "NEBULA", url: "https://wonderly-nebula.pages.dev/?lang=en" },
      { label: "PHYSICS LAB", url: "https://wonderly-physics-lab.pages.dev/?lang=en" },
      { label: "THE LAST SIGNAL", url: "https://wonderly-last-signal.pages.dev/?lang=en" },
      { label: "STORYVERSE", url: "https://wonderly-storyverse.pages.dev/?lang=en" }
    ],
    cover: { src: "assets/img/wonderly-cover.webp", alt: "Wonderly home page: the words Small doors, big worlds beside a glowing blue door at night", w: 1000, h: 538 },
    images: [],
    film: {
      src: "assets/video/wonderly-film.mp4", poster: "assets/img/wonderly-film-cover.webp", w: 720, h: 1280,
      label: "Wonderly teaser film: four doors, one for each world",
      text: "A 22-second teaser: four doors, four worlds, and one question. Which would you open first?",
      warning: "Contains fast cuts and flashing lights."
    },
    tour: {
      caption: "The worlds are shown in Arabic here, except THE LAST SIGNAL. Each one also runs in English.",
      tracks: [
        { id: "portal", label: "The portal", device: "browser", fit: "top", bg: "#1A1B3D", address: "wonderly-exe.pages.dev", steps: [
          { src: "assets/img/wonderly-home.webp", w: 1000, h: 625, alt: "Wonderly home page: the words Small doors, big worlds beside a glowing blue door at night", title: "Small doors, big worlds", text: "The home page opens with the brand's door and leads straight to the worlds." },
          { src: "assets/img/wonderly-worlds.webp", w: 1000, h: 625, alt: "Worlds page with large cards for NEBULA and PHYSICS LAB, each with a button to enter", title: "Pick a world", text: "Each world has its own card, colours and page, and opens at its own address." },
          { src: "assets/img/wonderly-studio.webp", w: 1000, h: 625, alt: "Studio page titled What we make things with, listing the tools used and what each one made", title: "How it was made", text: "The Studio page lists the tools really used, what each one made and what it costs." }
        ] },
        { id: "worlds", label: "The worlds", device: "browser", fit: "top", bg: "#0E0F24", address: "wonderly-exe.pages.dev/worlds", steps: [
          { src: "assets/img/wonderly-nebula.webp", w: 1000, h: 562, alt: "NEBULA opening screen in Arabic: a ringed planet in a purple sky", title: "NEBULA", text: "An invented universe to explore in 3D, planet by planet." },
          { src: "assets/img/wonderly-nebula-planet.webp", w: 1000, h: 562, alt: "Inside a NEBULA planet: a small orange submarine meets glowing sea creatures", title: "Inside a planet", text: "On this planet you steer a submarine and speak with its inhabitants in light." },
          { src: "assets/img/wonderly-physics-lab.webp", w: 1000, h: 625, alt: "PHYSICS LAB in Arabic: a drop test in front of a globe, with controls for gravity and height and a chart of speed", title: "PHYSICS LAB", text: "Drop a steel ball and a feather, change gravity, and compare the readings." },
          { src: "assets/img/wonderly-last-signal.webp", w: 1000, h: 625, alt: "THE LAST SIGNAL title screen: a red light glowing on a dark monitor", title: "THE LAST SIGNAL", text: "Take the night shift at a station that stopped answering, and find out why." },
          { src: "assets/img/wonderly-storyverse.webp", w: 900, h: 506, alt: "STORYVERSE: a girl in a yellow coat, a small robot and a woman in a lost property office", title: "STORYVERSE", text: "In The Lost Things Office, a girl has forgotten her name. Your choices lead to different endings." }
        ] }
      ]
    }
  },

  {
    id: "bousla",
    featured: true,
    order: 3,
    tags: ["mobile", "web", "team", "ai"],
    title: "Bousla",
    titleAr: "بوصلة",
    tagline: "An AI-powered learning compass that looks past grades to find the concepts students haven't really mastered yet.",
    kind: "Team project (G_Ai) · Educathon 2026, Hebron University",
    year: "2026",
    role: "Backend, Security, Integration & Deployment Lead",
    stack: ["Flutter", "Flutter web", "Dart", "Firebase Auth", "Cloud Firestore", "Firestore security rules", "Firebase Hosting", "App Check", "Firebase AI Logic (Gemini)", "ESCO"],
    problem: [
      "A student can pass a course and still have gaps in foundational concepts. Those gaps usually only show up later, in the courses built on them.",
      "Many students also can't see how what they study connects to the careers they want."
    ],
    solution: [
      "AI runs through the whole platform, from preparing the content to guiding each student, while the instructor stays in control.",
      "AI generates, the instructor approves: AI works through the course material and generates questions and learning resources for its key concepts. The instructor approves, edits or rejects each one, or adds their own.",
      "Instant participation: instructors launch short in-class questions, and students join with a QR code or link. There's no app to install.",
      "Concept-level insight: every question is mapped to a concept, so Bousla estimates mastery per concept instead of giving one score.",
      "Personalized learning: AI points out possible prerequisite gaps, explains them, and recommends resources matched to each student.",
      "Learn, then verify: after studying, the student takes a follow-up quiz that checks whether the gap has actually closed.",
      "Career path: course concepts are linked to real career skills, so students see which skills they're building toward a target role and what's still missing.",
      "Live classroom insights: instructors see aggregated results during class, and a concept is hidden when fewer than 3 students answered it, to protect privacy.",
      "Bilingual: full Arabic and English support from day one."
    ],
    contribution: [
      {
        heading: "Backend architecture and security",
        items: [
          "Set up Firebase Authentication, Firestore, Hosting, and Gemini through Firebase AI Logic.",
          "Implemented App Check protection.",
          "Wrote and tested the backend security rules.",
          "Made answer keys readable by teachers only.",
          "Implemented anonymous student participation.",
          "Restricted each student profile to its owner.",
          "Implemented admin approval of teacher accounts."
        ]
      },
      {
        heading: "Student profiles and sessions",
        items: [
          "Built optional student profiles that need explicit consent and can be deleted.",
          "Integrated Google sign-in.",
          "Kept sessions across browsers and devices, and showed each student their own session results.",
          "Let students choose their profile name and image.",
          "Investigated and fixed saving issues found in testing, including one specific to Safari."
        ]
      },
      {
        heading: "Career path and job market data",
        items: [
          "Connected job skills to the European ESCO classification.",
          "Designed how local job ads are collected and implemented their processing.",
          "Set conservative counting rules: an ad doesn't count until its skills are mapped by hand, and local statistics aren't shown for a job with fewer than 10 relevant ads."
        ]
      },
      {
        heading: "AI reliability",
        items: [
          "Added an automatic fallback when Gemini is slow or unavailable.",
          "Replaced silent failures with clear error messages.",
          "Experimented with web search for real sources and links. This stayed an experiment and was not released."
        ]
      },
      {
        heading: "Team integration and deployment",
        items: [
          "Reviewed teammates' pull requests and resolved merge conflicts without losing anyone's work.",
          "Managed deployment and checked the automated tests before each release.",
          "Coordinated team testing and turned rehearsal feedback into concrete fixes and tasks.",
          "Updated the documentation and contributed to the presentation and the AI usage disclosure the competition required."
        ]
      }
    ],
    results: [
      { value: "549", label: "automated tests passing on 28 Nov 2026: 358 app, 134 engine, 57 security rules" },
      { value: "3rd", label: "place at Educathon 2026" },
      { value: "AR / EN", label: "students answer in Arabic or English" }
    ],
    notes: [
      "Bousla is a team project built for a competition. It runs as a live web app on Firebase's free plan, not as a commercial product.",
      "Test counts are from the team's record of 28 Nov 2026 and may differ today.",
      "The team used Claude Code as a development assistant, as stated in the project's AI usage disclosure."
    ],
    links: [
      { label: "Code on GitHub", url: "https://github.com/MaysamMB/Bousla" },
      { label: "Live web app", url: "https://bousla-educathon.web.app" }
    ],
    images: [
      { src: "assets/img/bousla-join-en.webp", alt: "Bousla student portal on a phone: the screen to join a session with a code", w: 480, h: 1066 },
      { src: "assets/img/bousla-answer-en.webp", alt: "Bousla question screen in English: 'Which property must a primary key have?' with three options", w: 480, h: 1066 },
      { src: "assets/img/bousla-answer-ar.webp", alt: "The same Bousla question screen in Arabic, laid out right to left", w: 480, h: 1066 }
    ],
    tour: {
      caption: "Screenshots from the live web app. The session code and QR code are blurred, and the student email is replaced.",
      tracks: [
        { id: "student", label: "Student", steps: [
          { src: "assets/img/bousla-home.webp", w: 480, h: 1039, alt: "Bousla home screen in Arabic with two buttons: join a session, and I'm an instructor", title: "Join a live session", text: "Students join their class session by scanning the instructor's QR code or typing the join code." },
          { src: "assets/img/bousla-answer-ar.webp", w: 480, h: 1066, alt: "A Bousla question in Arabic about primary keys, with three options", title: "Answer, concept by concept", text: "Every question is linked to a course concept, so each answer becomes evidence about that concept, not just a mark." },
          { src: "assets/img/bousla-answer-en.webp", w: 480, h: 1066, alt: "The same question screen in English, laid out left to right", title: "Arabic or English", text: "The whole app switches between Arabic and English, right to left or left to right, in light or dark mode." },
          { src: "assets/img/bousla-profile.webp", w: 480, h: 1039, alt: "Student profile with a knowledge map, learning progress and career path", title: "My learning journey", text: "The profile brings it together: a knowledge map of concepts to review, progress across saved sessions, and a career path." },
          { src: "assets/img/bousla-my-sessions.webp", w: 480, h: 1039, alt: "List of a student's sessions, each concept marked as may need review, in progress or not enough evidence yet", title: "Mastery for each concept", text: "Each session shows where the student stands on every concept. The app says these are estimates from a few questions, not final judgments." },
          { src: "assets/img/bousla-career.webp", w: 480, h: 1039, alt: "Experimental career path screen: choose a job such as database developer and see core and useful skills", title: "Career path (experimental)", text: "Students pick a job, such as database developer, and see which skills from the European ESCO classification their courses already measure." },
          { src: "assets/img/bousla-market.webp", w: 480, h: 1039, alt: "Local market panel: the skills most requested in a sample of 10 local job posts", title: "What local jobs ask for", text: "An early sample of 10 local job posts shows the most requested skills, and which of them Bousla can measure so far." }
        ] },
        { id: "instructor", label: "Instructor", steps: [
          { src: "assets/img/bousla-question-review.webp", w: 480, h: 1039, alt: "Question review screen: AI-suggested questions from the course material waiting for approval, with approve, edit and reject buttons", title: "AI drafts, the instructor decides", text: "Gemini suggests questions from the course material, each linked to a concept. Nothing reaches students until the instructor approves, edits or rejects it." },
          { src: "assets/img/bousla-resources.webp", w: 480, h: 1039, alt: "Learning resources screen: AI suggestions that describe what to search for, waiting for the instructor to add a link", title: "Learning resources", text: "The AI only describes what to look for. The instructor finds the real source, checks it and adds the link, so students see approved resources only." },
          { src: "assets/img/bousla-new-session.webp", w: 480, h: 1039, alt: "New session screen for a databases course, using 9 approved questions", title: "Start a session", text: "The instructor picks the course and opens a session with the approved questions." },
          { src: "assets/img/bousla-join-qr.webp", w: 480, h: 1039, alt: "Session screen with a join code, link and QR code, blurred here, plus a large classroom view and the number of answers", title: "Share it with the class", text: "A join code, link and QR code, a large view for the projector, and a live count of students and answers." },
          { src: "assets/img/bousla-class-insights.webp", w: 480, h: 1039, alt: "Session results: a summary of the class's concepts with review priorities and a presentation mode", title: "What does the class understand?", text: "Results sum up the class by concept, point out what to review first, and have a presentation mode for showing them in class." }
        ] }
      ]
    }
  },

  {
    id: "staff-permissions",
    featured: true,
    order: 4,
    tags: ["mobile", "team"],
    title: "Staff Permissions",
    tagline: "Lets a business owner decide exactly what each employee can see and do in a debt-tracking app, with the server enforcing it.",
    kind: "Internship feature · Co.Te.De Technologies",
    year: "2026",
    role: "Flutter frontend developer",
    stack: ["Flutter", "Riverpod 3", "Dio", "REST API", "TestFlight"],
    problem: [
      "Before this feature, a staff account had broad access. A shop owner had two bad options: give an employee everything, or do all the work themselves."
    ],
    solution: [
      "The owner turns 30 permissions in 9 groups on or off for each employee, starting from ready-made defaults for each role. Every switch has a line explaining its effect in plain words.",
      "The server is the source of truth and rejects any request that isn't allowed. The app hides or disables what an employee can't use, so they never press a button only to get an error.",
      "Saving is all or nothing in one request, so an employee is never left half updated. If permissions can't be loaded, or the device is offline, the app blocks changes instead of allowing everything."
    ],
    contribution: [
      {
        heading: "My part: the Flutter frontend",
        items: [
          "Screens to add a staff member with role defaults and to manage permissions with switches, plain-language notes and dependencies between permissions.",
          "A tolerant parser for the permission tree that skips unexpected values instead of crashing.",
          "Automatic refresh when the server refuses a request (at most once every 10 seconds), and an offline mode that blocks changes until permissions are checked again.",
          "Prepared the feature's Demo Day presentation, December 2026."
        ]
      }
    ],
    results: [
      { value: "30", label: "permissions in 9 groups" },
      { value: "3", label: "roles with server-side defaults" }
    ],
    notes: ["Built as part of a team. The team used Claude Code as a development assistant."],
    links: [],
    images: [
      { src: "assets/img/staff-add-account.webp", alt: "Add Account screen: phone number, full name, role set to Staff, and permission groups showing how many are on", w: 480, h: 1039 }
    ],
    confirm: ""
  },

  {
    id: "student-schedule",
    featured: true,
    order: 5,
    tags: ["mobile"],
    title: "Student Schedule",
    tagline: "A university schedule app with a daily overview, filters and dark mode.",
    kind: "Personal project",
    year: "2025",
    role: "Design and development",
    stack: ["React Native", "Expo", "React Navigation", "Context API"],
    problem: ["Students juggle lectures, labs, assignments and exams across a week and want one quick view of today."],
    solution: [
      "The home screen greets the student, sums up today's classes, assignments and homework, and lists courses with lecture or lab badges.",
      "A horizontal filter bar switches between Today, Exams, Project and Courses. Tapping a course opens its details. A moon button switches between dark and light mode."
    ],
    contribution: [
      {
        heading: "What I built",
        items: [
          "All screens: home with overview panel, filters and course list, and a course details screen.",
          "Stack navigation that passes the selected course to the details screen.",
          "Shared state through React Context API.",
          "Full dark and light themes."
        ]
      }
    ],
    results: [],
    notes: [],
    links: [{ label: "Code on GitHub", url: "https://github.com/MaysamMB/Student-Schedule-App" }],
    images: [
      { src: "assets/img/schedule-dark-home.webp", alt: "Student Schedule home screen in dark mode with today's overview and course list", w: 316, h: 693 },
      { src: "assets/img/schedule-light-home.webp", alt: "Student Schedule home screen in light mode", w: 327, h: 700 }
    ]
  },

  {
    id: "skinaura",
    featured: true,
    order: 6,
    tags: ["web"],
    title: "SkinAura",
    tagline: "A responsive skincare store website with login, a cart and product management.",
    kind: "Personal project",
    year: "2025",
    role: "Design and development",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    problem: ["A small beauty brand needs a site that works on any screen and lets staff manage products without editing code."],
    solution: [
      "A multi-section responsive storefront: hero, featured products, services and pricing, team, news and contact.",
      "A PHP and MySQL backend adds user login, a shopping cart, and full create, read, update and delete for products."
    ],
    contribution: [
      {
        heading: "What I built",
        items: [
          "The frontend layout with Flexbox and Grid, dropdown navigation and hover effects.",
          "Login and product CRUD pages in PHP connected to MySQL.",
          "The shopping cart and error pages."
        ]
      }
    ],
    results: [],
    notes: ["The GitHub Pages demo only shows the frontend. Login, cart and product management need the PHP and MySQL backend running locally."],
    links: [
      { label: "Code on GitHub", url: "https://github.com/MaysamMB/SkinAura-WebSite-Project" },
      { label: "Frontend demo", url: "https://maysammb.github.io/SkinAura-WebSite-Project/" }
    ],
    cover: { src: "assets/img/skinaura-home.webp", alt: "SkinAura home page: a full-width hero with the headline Where beauty meets science for you, navigation and two buttons", w: 1000, h: 483 },
    images: [
      { src: "assets/img/skinaura-home.webp", alt: "SkinAura home page: a full-width hero with the headline Where beauty meets science for you, navigation and two buttons", w: 1000, h: 483, wide: true }
    ],
    imageNote: "Add a screenshot of the product management page if you have one."
  },

  {
    id: "dalil",
    featured: true,
    order: 7,
    tags: ["web", "team", "ai"],
    title: "Dalil",
    titleAr: "دليل",
    tagline: "An Arabic-first academic advisor that answers students' questions from official university documents, with the source and page for every answer.",
    kind: "Team project · IEEE RAG Hackathon 2026, Bethlehem University",
    year: "2026",
    role: "Technical Lead & RAG Engineer",
    stack: ["Python", "Retrieval-Augmented Generation", "ChromaDB", "sentence-transformers", "OpenAI API", "Gradio", "PyMuPDF", "EasyOCR", "pytest"],
    problem: ["University rules are spread across regulations, guides and study plans. Students ask in everyday Palestinian Arabic, while the documents use formal Arabic."],
    solution: [
      "Dalil indexes official university documents, rewrites a dialect or follow-up question into formal Arabic, retrieves the relevant passages, and answers only from that evidence, citing the source and the page or article.",
      "When the documents don't cover a question, it says so instead of guessing."
    ],
    contribution: [
      {
        heading: "Repository and architecture",
        items: [
          "Set up the project on GitHub and split it into separate modules: ingestion, chunking, embeddings, retrieval and generation.",
          "Ran all work through feature branches and pull requests."
        ]
      },
      {
        heading: "Arabic documents and retrieval",
        items: [
          "Fixed Arabic text extraction from PDFs, added OCR for scanned files and made indexing more robust.",
          "Compared several multilingual embedding models on Arabic questions and chose multilingual-e5-small from the results.",
          "Rewrote dialect questions into formal Arabic before searching, and preferred the newest version when a document exists in several versions."
        ]
      },
      {
        heading: "Generation and evaluation",
        items: [
          "Connected the system to an LLM through the OpenAI API, with answers built only from retrieved sources and shown with citations.",
          "Made it refuse questions outside the documents, and show the tokens and cost of each answer.",
          "Built an evaluation script and test questions, including a check that citations are correct, and wrote an evaluation report from live runs."
        ]
      },
      {
        heading: "Interface and documentation",
        items: [
          "Built the Arabic right-to-left Gradio interface.",
          "Wrote the full README with an AI usage disclosure."
        ]
      }
    ],
    results: [{ value: "7th", label: "place at the IEEE RAG Hackathon, Bethlehem University, Nov 2026" }],
    notes: ["An independent prototype using public information from Palestine Polytechnic University. It doesn't replace official advisors."],
    links: [{ label: "Code on GitHub", url: "https://github.com/MaysamMB/IEEE-RAG-Hackathon" }],
    cover: { src: "assets/img/dalil-answer.webp", alt: "Dalil answering a question about the minimum credit hours per semester in Arabic, with its sources: the regulation article and the guide page", w: 1170, h: 641 },
    images: [
      { src: "assets/img/dalil-answer.webp", alt: "Dalil answers a question about the minimum credit hours per semester and lists its sources: a regulation article and a page of the university guide", w: 1170, h: 641, wide: true },
      { src: "assets/img/dalil-refusal.webp", alt: "Asked to write a song, Dalil politely declines because it only answers academic questions from the university's documents", w: 809, h: 507, wide: true },
      { src: "assets/img/dalil-chat.webp", alt: "Dalil's Arabic chat interface: the title Smart Academic Advisor, a conversation area and a box to type a question", w: 1000, h: 625, wide: true }
    ]
  },

  {
    id: "todo-app",
    featured: false,
    order: 8,
    tags: ["mobile"],
    title: "To-do app",
    tagline: "Flutter task manager with Riverpod, a REST API through Dio and local storage, deployed to GitHub Pages by GitHub Actions.",
    stack: ["Flutter", "Riverpod", "Dio", "shared_preferences", "GitHub Actions"],
    links: [{ label: "Code", url: "https://github.com/MaysamMB/to_do_app" }],
    images: []
  },
  {
    id: "shop-app",
    featured: false,
    order: 9,
    tags: ["mobile"],
    title: "Shop App (Flutter)",
    tagline: "Fruit and vegetable shop with tabbed categories, quantity controls and a live order summary.",
    stack: ["Flutter", "Dart"],
    links: [{ label: "Code", url: "https://github.com/MaysamMB/Shop_App" }],
    images: [{ src: "assets/img/shop-app-home.webp", alt: "Flutter shop app home screen with item list and order summary", w: 363, h: 548 }]
  },
  {
    id: "hebron-shop",
    featured: false,
    order: 10,
    tags: ["mobile"],
    title: "Hebron Shop (React Native)",
    tagline: "Gadget shop with product cards, a cart in Context API and a live cart badge.",
    stack: ["React Native", "Expo", "Context API"],
    links: [{ label: "Code", url: "https://github.com/MaysamMB/Hebron_Shop_ReactNative" }],
    images: [{ src: "assets/img/hebron-shop-home.webp", alt: "Hebron Shop home screen with product cards", w: 325, h: 704 }]
  },
  {
    id: "athkar",
    featured: false,
    order: 11,
    tags: ["mobile"],
    title: "Morning Athkar",
    tagline: "Arabic morning remembrance app with a tap counter for each dhikr.",
    stack: ["React Native", "Expo"],
    links: [{ label: "Code", url: "https://github.com/MaysamMB/AZKAR_SABAH_APP" }],
    images: [{ src: "assets/img/athkar-home.webp", alt: "Athkar app showing Arabic text cards with counters", w: 325, h: 705 }]
  }
];
