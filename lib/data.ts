// All portfolio copy lives here. Edit this file, not the components.

export const profile = {
  name: "Prince Nagac",
  role: "Full-stack Developer",
  location: "Canada | Philippines",
  status: "Open for freelance & full-time",
  email: "princenagac12@gmail.com",
  year: "2026",
  // full name split over two lines so it never wraps differently in the intro and on the page
  headline: ["Prince Drethluis", "Guilerey O. Nagac"],
  title: "Full-Stack Engineer・Mobile Developer・Agentic Coding",
  experience: "6+ years building",
  intro:
    "I build web and mobile apps end to end: typed APIs, fast interfaces, and solid back ends that keep them running.",
  // About page; the home card shows the first paragraph only
  about: [
    "I'm Prince Nagac, a full stack and mobile developer based in Cagayan de Oro City, Philippines, and Sherbrooke, Quebec, Canada. I specialize in building fast, accessible and responsive web and mobile apps with React and React Native, backed by clean, well-typed APIs.",
    "I started out freelancing, designing websites and interfaces and turning those designs into fully working products for clients. Much of what I know I taught myself by shipping real projects alongside my IT degree at Liceo de Cagayan University.",
    "Since then I've delivered personal projects and commissions ranging from a chess learning platform to the inventory, enrollment and point-of-sale systems that keep a business running. Since 2024 I've also worked at C-One Steel Corporation as an in-house developer and Network and Technology Services Engineer.",
    "I care about features that work the way people need them to, logic that holds up with real data, code that's easy to maintain, and picking the right stack for each project, and I keep sharpening my skills with every build.",
  ],
  focus: ["React & React Native", "UI/UX Design", "Responsive Design", "API Integration"],
  exploring: ["System Design", "Scalable Architectures", "Event-Driven Architecture"],
  facts: ["Cagayan de Oro, PH", "BS Information Technology", "Now at C-One Steel"],
  links: [
    { label: "GitHub", href: "https://github.com/prince0010" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/princenagac/" },
    { label: "Resume", href: "/prince-nagac-resume.docx" },
  ],
}

// Profile links plus email: the sidebar list and the home hero buttons. "#" marks a link that isn't live yet.
export const links = [...profile.links, { label: "Email", href: `mailto:${profile.email}` }]

// Sidebar pages. Paths are absolute so they work from any route.
export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Stack", href: "/stack" },
  { label: "Journey", href: "/journey" },
  // { label: "Contact", href: "/#contact" }, // hidden with the Contact section in app/page.tsx
]

// Languages & frameworks I build with.
export const stack = [
  "TypeScript",
  "Next.js",
  "React",
  "React Native",
  "Expo",
  "Tailwind CSS",
  "shadcn/ui",
  "GraphQL",
  "Apollo",
  "MongoDB",
  "Node.js",
  "Zod",
  "Zustand",
]

// Tools & services I've worked with.
export const tools = ["VS Code", "GitHub", "Docker", "Kubernetes", "Vercel", "Expo EAS", "Mapbox", "MongoDB Atlas", "Ably"]

export const stackGroups = [
  { title: "Frontend", items: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "TanStack"] },
  { title: "Backend", items: ["Node.js", "GraphQL", "MongoDB", "NextAuth", "Zod"] },
  { title: "Mobile", items: ["Expo", "React Native", "Reanimated", "Skia", "Mapbox"] },
]

// One-line "what is it" per technology, shown in the /stack hover cards.
export const techInfo: Record<string, string> = {
  "Next.js": "React framework for full-stack web apps with server rendering and routing.",
  React: "Component library for building user interfaces.",
  "Tailwind CSS": "Utility-first CSS framework for styling straight in markup.",
  "shadcn/ui": "Copy-in, accessible React components built on Radix and Tailwind.",
  TanStack: "Headless libraries for data fetching, tables and routing.",
  "Node.js": "JavaScript runtime for servers, APIs and tooling.",
  GraphQL: "Query language that lets clients ask an API for exactly the data they need.",
  MongoDB: "Document database that stores flexible JSON-like records.",
  NextAuth: "Authentication for Next.js: sessions, OAuth and credentials.",
  Zod: "TypeScript-first schema validation.",
  Expo: "Platform and tooling for building React Native apps.",
  "React Native": "Build native iOS and Android apps with React.",
  Reanimated: "Smooth 60fps animations for React Native, run on the UI thread.",
  Skia: "2D graphics engine for custom drawing in React Native.",
  Mapbox: "Customizable maps, geocoding and navigation APIs.",
  "VS Code": "Code editor with extensions, debugging and Git built in.",
  GitHub: "Hosting for Git repositories, pull requests and CI.",
  Docker: "Packages apps and their dependencies into portable containers.",
  Kubernetes: "Orchestrates containers: deploys, scales and heals them across a cluster.",
  Vercel: "Cloud platform for deploying frontends and Next.js apps.",
  "Expo EAS": "Expo's cloud service for building and shipping app binaries and updates.",
  "MongoDB Atlas": "Fully managed MongoDB in the cloud.",
  Ably: "Realtime messaging infrastructure for live updates and chat.",
}

export const now = "Learning more about realtime sync and offline-first mobile apps."

export const stats = [
  { value: "2+", label: "Shipped apps" },
  { value: "15+", label: "Tools daily" },
  { value: "100%", label: "TypeScript" },
]

export type Project = {
  slug: string
  title: string
  kind: string
  year: string
  summary: string
  file: string
  sizeMb: number
  points: string[]
  stack: string[]
  href?: string
  images?: string[] // first is the card thumbnail; the preview modal can flip through all
  phones?: string[] // portrait app screenshots shown in phone frames on the card; `images` then fills the preview
}

export const projects: Project[] = [
  {
    slug: "globe-dive",
    file: "GlobeDive.tsx",
    sizeMb: 1.7,
    title: "Globe Dive",
    kind: "Mobile app",
    year: "2026",
    summary:
      'A spinning 3D Earth you can talk to. Say "Alice" or type a place and the camera dives from space down to the street, with live layers and weather wherever you land.',
    points: [
      "Voice search: say a place and fly from orbit to 3D landmarks like the Eiffel Tower",
      "Live layers: ISS and satellites, day and night, earthquakes, rain radar, flights and wind",
      '"What\'s above me?" lists the planets and satellites overhead, plus asteroids passing Earth today',
      "Built on NASA APIs: real photos of the whole Earth from the EPIC camera on the DSCOVR satellite, and live data on asteroids passing Earth",
      "Local weather with a 24-hour forecast, guided tours and a daily geography challenge",
    ],
    stack: ["Expo", "React Native", "Mapbox", "Skia", "TypeScript", "NASA API"],
    phones: ["/projects/globe-dive/globe.jpg", "/projects/globe-dive/iss-weather.jpg"],
    images: [
      "/projects/globe-dive/globe.jpg",
      "/projects/globe-dive/layers.jpg",
      "/projects/globe-dive/above-you.jpg",
      "/projects/globe-dive/asteroids.jpg",
      "/projects/globe-dive/eiffel-tower.jpg",
      "/projects/globe-dive/great-wall.jpg",
      "/projects/globe-dive/angkor-wat.jpg",
      "/projects/globe-dive/weather.jpg",
      "/projects/globe-dive/iss-weather.jpg",
      "/projects/globe-dive/earth-epic.jpg",
    ],
  },
  {
    slug: "web-pos",
    file: "Pos.ts",
    sizeMb: 4.2,
    title: "Point of Sales",
    kind: "Web app",
    year: "2026",
    summary: "Register checkout, product and outlet management, and customer store-credit tracking for retail teams.",
    points: [
      "GraphQL API with Apollo Server, split per domain",
      "Role-based auth, PIN switch-user and idle lock screen",
      "Cash register sessions with cash-in / cash-out movements",
    ],
    stack: ["Next.js", "GraphQL", "MongoDB", "NextAuth", "shadcn/ui"],
    images: ["/projects/web-pos/login.png", "/projects/web-pos/dashboard.png", "/projects/web-pos/sales.png"],
  },
  {
    slug: "avenova",
    file: "Avenova.tsx",
    sizeMb: 3.1,
    title: "Avenova Enrollment System",
    kind: "Desktop app",
    year: "2026",
    summary:
      "Windows desktop app for school enrollment: student intake, approvals, fee packages, statements of account and official receipts.",
    points: [
      "9-step intake wizard with duplicate-student detection and webcam photo capture",
      "Fee snapshots frozen on approval, so old statements print with that year's prices",
      "In-memory access token, httpOnly refresh cookie, single shared refresh on 401",
      "Static Next.js export served inside Electron, packaged as an NSIS installer",
    ],
    stack: ["Next.js", "TypeScript", "Electron", "Tailwind CSS", "shadcn/ui", "Zod"],
    href: "https://github.com/prince0010/Avenova_Enrollment_Software_System_Frontend",
    images: ["/projects/avenova/login.jpg", "/projects/avenova/dashboard.png"],
  },
]

// Older projects carried over from the previous portfolio (github.com/prince0010/PN); screenshots in public/projects/archive.
// Summaries describe what each screenshot shows; stack only where the screenshot proves it.
export type ArchiveProject = {
  slug: string
  title: string
  kind: string
  summary: string
  image?: string
  images?: string[] // gallery; first is the card thumbnail
  phones?: string[] // portrait app screenshots, shown in phone frames
  points?: string[]
  stack?: string[]
  href?: string
}

// Projects page order, by slug.
export const projectOrder = [
  "we-chess-app",
  "we-chess",
  "game-calculator",
  "blabface",
  "short-haul",
  "web-pos",
  "stockroom-inventory",
  "gusaction",
  "avenova",
  "hris",
  "badminton-events",
  "narva",
  "pcis",
  "bfp-fic",
  "globe-dive",
  "laravel-task-list",
  "book-review",
  "task-todo",
]

export const archive: ArchiveProject[] = [
  {
    slug: "we-chess-app",
    title: "We Chess App",
    kind: "Mobile app",
    summary:
      "Chess app for kids and families, with a panda pet to feed and put to sleep, plus stories, games and play.",
    phones: ["/projects/we-chess-app/screen-1.jpg", "/projects/we-chess-app/screen-3.jpg"],
  },
  // placeholders until real details arrive
  {
    slug: "we-chess",
    title: "We Chess",
    kind: "Web app",
    summary:
      "Full-stack chess education platform: find and book verified coaches, sign up for seminars, and review games with an in-browser Stockfish engine.",
    images: [
      "/projects/we-chess/hero.png",
      "/projects/we-chess/training.png",
      "/projects/we-chess/coaches.png",
      "/projects/we-chess/app.png",
    ],
    points: [
      "Coach marketplace: searchable directory, booking requests and an admin approval queue",
      "Five roles guarded in Next.js middleware and GraphQL resolvers",
      "Stockfish game review in the browser: eval bar and engine lines, no server cost",
      "Modular GraphQL domain layer with cursor pagination on every table",
    ],
    stack: ["Next.js", "TypeScript", "GraphQL", "MongoDB", "NextAuth", "Tailwind CSS", "Stockfish.js"],
    href: "https://www.we-chess.com/",
  },
  {
    slug: "stockroom-inventory",
    title: "Stockroom Inventory",
    kind: "Web app",
    summary:
      "Multi-branch inventory system: barcode scanning, stock health at a glance, expiry tracking, daily shift counts and a built-in AI assistant.",
    images: [
      "/projects/stockroom/overview.png",
      "/projects/stockroom/scan.png",
      "/projects/stockroom/products.png",
      "/projects/stockroom/daily-count.png",
      "/projects/stockroom/shift-count.png",
    ],
    points: [
      "Scan a barcode to pull up an item, then add, deduct or transfer stock between branches",
      "Overview of stock value, health and flow, with low-stock and expiry alerts",
      "Daily counting calendar that flags products two counters counted differently",
      "Morning and afternoon shifts side by side, with each count's history",
      "AI assistant that answers only stockroom questions, in English, Filipino or Taglish, from read-only lookups limited to the branches each user may see",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Redis", "Tailwind CSS", "Gemini API"],
  },
  {
    slug: "gusaction",
    title: "GusAction",
    kind: "Web app",
    summary:
      "Community reporting site for Barangay Gusa, Cagayan de Oro: residents report local problems like uncollected garbage or blocked drainage, and barangay staff track each one until it is fixed.",
    images: [
      "/projects/gusaction/login.png",
      "/projects/gusaction/dashboard.png",
      "/projects/gusaction/report-details.png",
      "/projects/gusaction/status-history.png",
      "/projects/gusaction/remarks.png",
      "/projects/gusaction/gallery.png",
      "/projects/gusaction/sign-up.png",
    ],
    points: [
      "Residents pick a category, describe the problem, pin the location on a map and attach photos",
      "Dashboard of every report with search and status, category and priority filters",
      "Each report keeps a status timeline from Pending to In Progress to Resolved, showing who changed it",
      "Remarks thread shared by staff and the resident who filed the report",
      "Photo gallery with before and after comparisons of resolved reports",
      "Sign-in page with a community FAQ in Cebuano",
    ],
    stack: ["Next.js", "TypeScript", "GraphQL", "MongoDB", "NextAuth", "Leaflet", "Tailwind CSS"],
    href: "https://gusaction.vercel.app",
  },
  { slug: "hris", title: "HRIS", kind: "Coming soon", summary: "Details coming soon." },
  {
    slug: "game-calculator",
    title: "Game Calculator",
    kind: "Mobile app",
    summary:
      "Badminton doubles app that keeps the sessions, games, courts and shuttlecocks, and works out what each player pays.",
    phones: ["/projects/game-calculator/store/summary.jpg", "/projects/game-calculator/store/games.jpg"],
    images: [
      "/projects/game-calculator/store/summary.jpg",
      "/projects/game-calculator/store/sessions.jpg",
      "/projects/game-calculator/store/games.jpg",
      "/projects/game-calculator/store/new-game.jpg",
      "/projects/game-calculator/store/game.jpg",
      "/projects/game-calculator/store/accessories.jpg",
      "/projects/game-calculator/store/users.jpg",
      "/projects/game-calculator/store/sign-in.jpg",
    ],
    points: [
      "Splits court time and shuttlecocks between the players of each game, then rounds each player's total up to the next ₱5",
      "Sponsors: one player can pay another player's share of a game",
      "Players in an unfinished game cannot be picked for another one",
      "Live updates: the server checks every change and open phones show it right away, or within about 15 seconds when the live connection drops",
      "Sign-in with admin and player roles",
    ],
    stack: ["React Native", "TypeScript", "NativeWind", "PostgreSQL", "Neon Functions", "Neon Realtime", "Neon Auth"],
    href: "https://github.com/prince0010/new_game_calculator_2026",
  },
  {
    slug: "blabface",
    title: "Blabface",
    kind: "Mobile app",
    summary:
      "Party game for 3 to 10 friends and one phone. The screen is a face that turns the color of whoever should hold it, and its big mouth says what to do.",
    phones: ["/projects/blabface/start.jpg", "/projects/blabface/impostor-you.jpg"],
    images: [
      "/projects/blabface/start.jpg",
      "/projects/blabface/players.jpg",
      "/projects/blabface/impostor-rules.jpg",
      "/projects/blabface/impostor-you.jpg",
      "/projects/blabface/impostor-vote.jpg",
      "/projects/blabface/act-it-out.jpg",
      "/projects/blabface/most-likely.jpg",
      "/projects/blabface/scores.jpg",
    ],
    points: [
      "Impostor: everyone sees the same secret word except one player, who has to blend in until the vote",
      "Act It Out and Most Likely, plus Mix It Up for a bit of everything",
      "Works offline, with no accounts, ads or tracking",
      "Rules are pure functions over one game state, so tests play whole rounds and a closed app reopens at the same spot",
      "Text in the mouth is measured first, then drawn at the biggest size that fits without splitting a word",
    ],
    stack: ["Expo", "React Native", "TypeScript", "Jest"],
    href: "https://github.com/prince0010/blabface",
  },
  {
    slug: "short-haul",
    title: "Short Haul",
    kind: "Mobile app",
    summary:
      "Everyday trips, logged like flights. Tap Land when you arrive: the app prints a boarding pass, stamps your passport and brings the memory back later.",
    phones: ["/projects/short-haul/store-v3/boarding-pass.jpg", "/projects/short-haul/store-v3/photos.jpg"],
    images: [
      "/projects/short-haul/store-v3/boarding-pass.jpg",
      "/projects/short-haul/store-v3/from-and-to.jpg",
      "/projects/short-haul/store-v3/arrivals.jpg",
      "/projects/short-haul/store-v3/stamps.jpg",
      "/projects/short-haul/store-v3/gallery.jpg",
      "/projects/short-haul/store-v3/photos.jpg",
      "/projects/short-haul/store-v3/sealed-bag.jpg",
      "/projects/short-haul/store-v3/monthly-report.jpg",
      "/projects/short-haul/store-v3/passport.jpg",
    ],
    points: [
      "From and To: the app fills in where you started, so picking where you landed logs the trip",
      "Arrivals board brings memories back after a day, a week, a month, 4 months and a year",
      "Each trip keeps its photos, passengers and a ten-second sound recording",
      "Street map with a memory at every place, plus a routes view drawn around home",
      "Weekly routes, badges, monthly reports, daily reminders and a home screen widget",
      "No server and no login: the log is stored on the phone in SQLite, with zip export and restore",
    ],
    stack: ["Expo", "React Native", "TypeScript", "Expo Router", "SQLite", "React Native Maps"],
    href: "https://github.com/prince0010/Short-Haul",
  },
  {
    slug: "badminton-events",
    title: "Badminton Events Platform & Company Website",
    kind: "Coming soon",
    summary: "Details coming soon.",
  },
  {
    slug: "laravel-task-list",
    title: "Task List App",
    kind: "Web app",
    summary: "Create, complete and page through tasks.",
    image: "/projects/archive/laravel-task-list.png",
    stack: ["Laravel"],
  },
  {
    slug: "task-todo",
    title: "Task Todo List Web App",
    kind: "Web app",
    summary: "Add, complete and delete tasks, with a completed section and a light/dark toggle.",
    image: "/projects/archive/task-todo.png",
  },
  {
    slug: "bfp-fic",
    title: "BFP Fire Inspection Certificate System",
    kind: "Web app",
    summary:
      "Admin dashboard for the Nazareth Bureau of Fire Protection: accounts, inspectors, and inspection-order requests with weekly and monthly charts.",
    image: "/projects/archive/bfp-fic.png",
    stack: ["PHP"],
  },
  {
    slug: "pcis",
    title: "Police Clearance Issuance System",
    kind: "Desktop app",
    summary:
      "Windows desktop app for El Salvador City's police clearance: clerk intake, record checks and printed certificates.",
    points: [
      "Captures each applicant's photo, right thumbmark and signature",
      "Checks applicants against criminal records and flags hits for review",
      "Clerk compares a hit's attachment to confirm or clear it",
      "Prints the clearance certificate with QR code and the verifying and certifying officers",
    ],
    images: [
      "/projects/pcis/login.png",
      "/projects/pcis/completed.png",
      "/projects/pcis/hit-found.png",
      "/projects/pcis/attachment.png",
      "/projects/pcis/signature.png",
      "/projects/pcis/officers.png",
      "/projects/pcis/certificate.png",
    ],
  },
  {
    slug: "narva",
    title: "Narva Auto Parts",
    kind: "Web app",
    summary:
      "Inventory and credit system for an auto parts shop: parts by supplier, brand and model, live stock alerts, PDF reports and customer credit accounts with payment history.",
    images: [
      "/projects/narva/new.png",
      "/projects/narva/screen-1.png",
      "/projects/narva/screen-2.png",
      "/projects/narva/screen-3.png",
      "/projects/narva/screen-4.png",
      "/projects/narva/screen-5.png",
      "/projects/narva/screen-6.png",
      "/projects/narva/screen-7.png",
      "/projects/narva/screen-8.png",
    ],
    points: [
      "Dashboard of out-of-stock parts, with counts by brand and supplier",
      "Live stock alerts over server-sent events: restock a part from the alert panel and every signed-in user sees it at once",
      "Parts catalog with part number, brand, model, price code and stock, filterable by every column",
      "PDF exports of the current page, all products or out-of-stock items, with an optional summary and timestamp",
      "Customer credit accounts with credit limits, downpayments, balances and a payment history per invoice",
      "Suppliers, product types and staff accounts with roles, plus an activity log of who did what",
    ],
    stack: ["Next.js", "TypeScript", "GraphQL", "Apollo Client", "MongoDB", "NextAuth", "jsPDF", "Tailwind CSS"],
    href: "https://final-narva.vercel.app",
  },
  {
    slug: "book-review",
    title: "Book Review",
    kind: "Web app",
    summary: "Browse books by title search, with tabs for latest, popular and highest rated.",
    image: "/projects/archive/book-review.png",
  },
]

// From LinkedIn (linkedin.com/in/princenagac), newest first.
export const journey = [
  {
    period: "Oct 2024 — Now",
    title: "Network and Technology Services Engineer",
    place: "C-One Steel Corporation",
    detail: "Full-time, on-site in Cagayan de Oro. Also the company's in-house developer: TypeScript, parsing and more.",
  },
  {
    period: "Oct 2023 — Feb 2024",
    title: "Desktop Support Engineer",
    place: "Teleperformance",
    detail: "Internship, on-site. Computer hardware and network troubleshooting.",
  },
  {
    period: "Apr 2021 — Jul 2024",
    title: "Student Web Developer",
    place: "Liceo de Cagayan University",
    detail: "Freelance, on-site. Laravel, MongoDB and more.",
  },
  {
    period: "Apr 2021 — Jul 2024",
    title: "Web Developer",
    place: "Freelance",
    detail: "Hybrid. Java, React.js and more.",
  },
  {
    period: "Aug 2019 — Jul 2024",
    title: "BS Information Technology",
    place: "Liceo de Cagayan University",
    detail: "SBO Officer (Secretary). PHP, Laravel and more.",
  },
]

export const isCurrent = (j: (typeof journey)[number]) => j.period.includes("Now")

// Licenses & certifications from LinkedIn; images in public/certs.
export const certs = [
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    issued: "Jul 2022",
    image: "/certs/cisco-intro-cybersecurity.png",
    href: "https://www.credly.com/badges/8c8ff9a7-6461-4ae1-939a-be332ad458d2/public_url",
  },
  {
    title: "Unlocking Your Cybersecurity Career: Demystifying ISC2 Entry-Level Certifications",
    issuer: "DICT Philippines",
    issued: "Feb 2024",
    image: "/certs/isc2-career.jpg",
  },
  {
    title: "Cyber Resilience: Understanding the Evolving Landscapes of Data Leaks",
    issuer: "DICT Philippines",
    issued: "Feb 2024",
    image: "/certs/cyber-resilience.jpg",
  },
  {
    title: "Desktop Engineer",
    issuer: "TP",
    issued: "Oct 2, 2023 — Feb 2, 2024",
    image: "/certs/desktop-engineer.jpg",
  },
  {
    title: "Introduction to UI/UX Design",
    issuer: "DICT Philippines",
    issued: "Jun 2022",
    image: "/certs/ui-ux-design.jpg",
  },
  {
    title: "DevFest Geek Weeks 2021: Flutter 101",
    issuer: "Google Developer Groups",
    issued: "Oct 2021",
    image: "/certs/flutter-101.jpg",
  },
  {
    title: "DevFest Geek Weeks 2021: Beyond the Middle",
    issuer: "Google Developer Groups",
    issued: "Oct 2021",
    image: "/certs/beyond-the-middle.jpg",
  },
  {
    title: "DevFest Geek Weeks 2021: The Art of Product Management",
    issuer: "Google Developer Groups",
    issued: "Oct 2021",
    image: "/certs/product-management.jpg",
  },
]
