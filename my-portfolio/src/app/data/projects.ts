export type ProjectStatus = "shipped" | "progress";

export interface ProjectImage {
  src: string;
  alt: string;
}

export type ProjectCategory = "Payments" | "Real-time" | "Public sector" | "Marketplace";

export const projectCategories: ProjectCategory[] = ["Payments", "Real-time", "Public sector", "Marketplace"];

export interface Project {
  slug: string;
  featured?: boolean;
  categories: ProjectCategory[];
  architecture: string[];
  status: ProjectStatus;
  statusLabel: string;
  title: string;
  summary: string;
  highlights: string[];
  tags: string[];
  images?: ProjectImage[];
  liveUrl?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  demoNote?: string;
}

const cloudinary = (path: string) => `https://res.cloudinary.com/dnzsrncen/image/upload/${path}`;

export const projects: Project[] = [
  {
    slug: "singil",
    categories: ["Payments"],
    architecture: ["React client", "Express API · Zod", "PostgreSQL · Drizzle", "Redis + BullMQ workers", "PayMongo webhooks"],
    status: "shipped",
    statusLabel: "SaaS",
    title: "Singil",
    summary: "Invoicing app for small businesses to manage clients, send recurring invoices, and collect payments online.",
    highlights: [
      "Automates recurring invoices and background jobs with Redis and BullMQ.",
      "Verifies PayMongo webhooks and reconciles successful payments securely.",
      "Includes PDF exports, audit logs, dashboards, rate limiting, and role-based access.",
    ],
    tags: ["React", "TypeScript", "Express.js", "PostgreSQL", "Redis", "Drizzle ORM", "BullMQ", "PayMongo", "Zod", "Docker"],
    images: [
      { src: cloudinary("v1786708191/Screenshot_2026-08-14_194918_ggmvgk.png"), alt: "Singil landing page" },
      { src: cloudinary("v1786708191/Screenshot_2026-08-14_194944_qtokhs.png"), alt: "Singil landing page features" },
      { src: cloudinary("v1786708137/Screenshot_2026-08-14_194538_pc8qjp.png"), alt: "Singil dashboard" },
      { src: cloudinary("v1786708137/Screenshot_2026-08-14_194616_uvmesy.png"), alt: "Singil products page" },
      { src: cloudinary("v1786708137/Screenshot_2026-08-14_194811_te8n60.png"), alt: "Singil invoices page" },
    ],
    liveUrl: "https://singil-sys.vercel.app/",
    sourceUrl: "https://github.com/cubillaj/singil-system",
    demoNote: "Scheduled recurring invoices are paused in the live demo.",
  },
  {
    slug: "psu-recruitment",
    categories: ["Public sector"],
    architecture: ["React + Tailwind", "Django REST API · JWT", "AWS S3 documents", "OTP & email updates"],
    status: "shipped",
    statusLabel: "Capstone",
    title: "PSU Recruitment & Applicant Tracking System",
    summary: "Online hiring platform where applicants apply and HR staff across seven university campuses track every application.",
    highlights: [
      "Validates and stores applicant PDFs in AWS S3 with role-based access.",
      "Supports OTP verification, email updates, activity logs, and secure JWT authentication.",
      "Gives administrators analytics, filters, Excel exports, and automatic record archival.",
    ],
    tags: ["React", "Django REST Framework", "AWS S3", "Tailwind CSS", "JWT"],
    images: [
      { src: cloudinary("v1786708588/Screenshot_2026-08-14_195340_ukbwqz.png"), alt: "PSU Job Portal hero with the Login to Apply call to action" },
      { src: cloudinary("v1789001159/Screenshot_2026-09-10_084542_uyqkwu.png"), alt: "Accessibility tools panel open beside a job opening card" },
      { src: cloudinary("v1786708584/Screenshot_2026-08-14_195427_equdq1.png"), alt: "Why Choose PSU and How It Works sections" },
      { src: cloudinary("v1786708584/Screenshot_2026-08-14_195435_npwafl.png"), alt: "Accessibility features section and portal footer" },
      { src: cloudinary("v1789001271/Screenshot_2026-09-10_084743_pja0nm.png"), alt: "PSU opportunities page" },
      { src: cloudinary("v1786708585/Screenshot_2026-08-14_195617_klnstp.png"), alt: "PSU login page" },
      { src: cloudinary("v1786708585/Screenshot_2026-08-14_195608_ai9en2.png"), alt: "PSU register page" },
    ],
    liveUrl: "https://psu-jl.vercel.app/",
    sourceLabel: "Private repository",
  },
  {
    slug: "hearthside-rooms",
    categories: ["Real-time"],
    architecture: ["React client", "Socket.IO gateway", "Express API · Zod", "PostgreSQL", "Redis cache"],
    status: "shipped",
    statusLabel: "Real-time",
    title: "Hearthside Rooms",
    summary: "Private chat rooms for small teams, with live presence and saved message history.",
    highlights: [
      "Streams messages, presence, typing indicators, and read receipts with Socket.IO.",
      "Protects sessions with rotating refresh tokens and HTTP-only cookies.",
      "Includes role-based administration, paginated history, caching, and profile uploads.",
    ],
    tags: ["React", "TypeScript", "Socket.IO", "PostgreSQL", "Redis", "Node.js", "Express.js", "Zod"],
    images: [
      { src: cloudinary("v1786708861/Screenshot_2026-08-14_200029_bovhpy.png"), alt: "Hearthside login page" },
      { src: cloudinary("v1786708860/Screenshot_2026-08-14_200054_f0nfok.png"), alt: "Hearthside chat room" },
    ],
    liveUrl: "https://hearthsideroom.vercel.app/",
    sourceUrl: "https://github.com/cubillaj/HearthsideRooms",
  },
  {
    slug: "bjmp-reporting",
    featured: true,
    categories: ["Public sector"],
    architecture: ["React client", "Express API · Zod", "Prisma · PostgreSQL", "Redis sessions & cache", "GitHub Actions CI"],
    status: "shipped",
    statusLabel: "Internship",
    title: "BJMP Operations Reporting System - Region III",
    summary: "A centralized reporting platform for collecting and reviewing daily operational reports.",
    highlights: [
      "Handles multiple reporting schedules with transactional validation.",
      "Uses Redis-backed sessions and caching for secure, responsive workflows.",
      "Optimizes PostgreSQL analytics queries and includes CI and real-time infrastructure.",
    ],
    tags: ["React", "TypeScript", "Express.js", "PostgreSQL", "Prisma ORM", "Redis", "GitHub Actions", "Zod"],
    images: [
      { src: cloudinary("v1786707420/Screenshot_2026-08-14_115338_miwafd.png"), alt: "BJMP Region III daily situational reporting system hero" },
      { src: cloudinary("v1786707420/Screenshot_2026-08-14_115402_uheke9.png"), alt: "About the Jail Daily Situational Reporting System" },
      { src: cloudinary("v1786707420/Screenshot_2026-08-14_115457_hbi3o1.png"), alt: "Collaborative development partners: BJMP, PSU and SATEZO" },
      { src: cloudinary("v1786707420/Screenshot_2026-08-14_115433_u6yhrs.png"), alt: "System overview of reporting, dashboards and access control features" },
    ],
    sourceLabel: "Private organization repository",
  },
  {
    slug: "police-incident-reporting",
    categories: ["Public sector", "Real-time"],
    architecture: ["React + Zustand", "Express API · Zod", "Prisma · PostgreSQL", "Socket.IO alerts", "OpenRouter report drafts"],
    status: "shipped",
    statusLabel: "Public safety",
    title: "Police Incident Reporting and Documentation",
    summary: "Records workspace for logging incidents, assigning investigators, and drafting case reports.",
    highlights: [
      "Socket.IO delivers assignment alerts and notifications, with frontend state refreshed after reconnection to catch missed updates.",
      "Prisma transactions coordinate investigator reassignment, audit entries, and notifications so related database changes succeed together.",
      "OpenRouter generates spot and progress report drafts from structured case data, with Zod output validation and a required spot report reference for progress reports.",
    ],
    tags: ["React", "TypeScript", "PostgreSQL", "Socket.IO", "OpenRouter", "Vite", "Tailwind CSS", "Zustand", "Node.js", "Express", "Prisma", "Zod"],
    images: [
      { src: cloudinary("v1789001816/Screenshot_2026-09-10_085634_yxwczz.png"), alt: "Police incident reporting landing page" },
      { src: cloudinary("v1789001914/Screenshot_2026-09-10_085645_moadko.png"), alt: "Police incident reporting login page" },
    ],
    sourceLabel: "Private organization repository",
  },
  {
    slug: "construction-bidding",
    featured: true,
    categories: ["Marketplace", "Real-time"],
    architecture: ["Next.js + Payload CMS", "PostgreSQL row locks", "Pusher live bids", "Payload jobs on Vercel Cron", "Resend · S3 · Sentry"],
    status: "shipped",
    statusLabel: "Marketplace",
    title: "Construction Bid Marketplace",
    summary: "Reverse-bidding marketplace where construction owners post projects and subcontractors and suppliers bid them down.",
    highlights: [
      "Protects live auctions with PostgreSQL transactions and row locks, so two bids at once can't both take the lowest price, and late bids push back the closing time.",
      "Restricts winner-only documents with Payload access rules, so only the owner and the winning bidders can open them.",
      "Runs bidding rounds, closing reminders and throttled outbid emails as Payload job queues on Vercel Cron, so one project that fails doesn't stop the rest.",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Payload CMS", "PostgreSQL", "Zod", "Pusher", "Resend", "Amazon S3", "Sentry", "Playwright"],
    images: [
      { src: cloudinary("v1797685501/Screenshot_2026-12-19_205659_wlfvcj.png"), alt: "Live bidding for construction landing page with the current bidding round countdown" },
      { src: cloudinary("v1797685757/Screenshot_2026-12-19_210907_nouffo.png"), alt: "Projects open for bidding with current low bids and status" },
      { src: cloudinary("v1797685798/Screenshot_2026-12-19_210944_zmtrvl.png"), alt: "Bid calendar showing posting, sign-off, bidding and award dates for a monthly round" },
      { src: cloudinary("v1797686117/Screenshot_2026-12-19_211506_kdcnev.png"), alt: "Sign-in page for the live bidding floor" },
      { src: cloudinary("v1797686149/Screenshot_2026-12-19_211541_atxqtm.png"), alt: "Sign-up account type picker for owners, subcontractors, suppliers and professional services" },
      { src: cloudinary("v1797686179/Screenshot_2026-12-19_211607_aleywy.png"), alt: "Owner/GC sign-up form, step one of three" },
    ],
    sourceLabel: "Private team repository",
  },
  {
    slug: "extra-jobs",
    categories: ["Marketplace", "Payments"],
    architecture: ["Next.js + NextAuth", "Express API", "MongoDB transactions", "Stripe Connect escrow", "Socket.IO"],
    status: "shipped",
    statusLabel: "Freelance",
    title: "Extra Jobs",
    summary: "Jobs marketplace where clients post work, hire freelancers and local workers, and pay through escrow.",
    highlights: [
      "Holds client payments in escrow and pays workers through Stripe Connect transfers, with each money movement inside a MongoDB transaction.",
      "Verifies Stripe webhook signatures and records each event ID once in MongoDB, so a retried delivery never applies a payment or plan change twice.",
      "Encrypts National Insurance numbers and share codes with AES-256-GCM before storing them.",
    ],
    tags: ["Next.js", "React", "Tailwind CSS", "NextAuth.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "Socket.IO", "Stripe", "Cloudinary", "GitHub Actions"],
    images: [
      { src: cloudinary("v1797685345/Screenshot_2026-12-19_205259_jztoed.png"), alt: "Extra Jobs sign-in page with escrow-protected payments" },
    ],
    sourceLabel: "Private team repository",
  },
  {
    slug: "homewell",
    featured: true,
    categories: ["Payments"],
    architecture: ["React + Zustand", "Express API · Zod", "Prisma · PostgreSQL", "pg-boss jobs", "Stripe Connect · S3 · FCM"],
    status: "shipped",
    statusLabel: "Healthcare",
    title: "HomeWell",
    summary: "Home care agency platform for scheduling caregivers, verifying visits, and handling client billing and payroll.",
    highlights: [
      "Verifies caregiver visits with server-side geofence distance checks and clock-in selfies stored privately in Amazon S3.",
      "Processes client card payments through Stripe Connect and reconciles verified webhook events into invoices inside database transactions.",
      "Protects sessions with rotating refresh tokens, reuse detection, per-agency idle timeouts, IP allowlists, and rate-limited login.",
    ],
    tags: ["React", "TypeScript", "Tailwind CSS", "Zustand", "Express.js", "Zod", "Prisma ORM", "PostgreSQL", "pg-boss", "Stripe", "Amazon S3", "Firebase Cloud Messaging"],
    images: [
      { src: cloudinary("v1797685170/Screenshot_2026-12-19_205248_tlqqkf.png"), alt: "HomeWell landing page: run home care from shift to billing" },
    ],
    sourceLabel: "Private team repository",
  },
  {
    slug: "asap-lagundi",
    categories: ["Public sector", "Real-time"],
    architecture: ["React client", "Express API · JWT", "MongoDB · Mongoose", "Socket.IO broadcasts", "Cloudinary evidence"],
    status: "shipped",
    statusLabel: "Community safety",
    title: "A.S.A.P. Lagundi",
    summary: "Community incident reporting with live updates for local responders and administrators.",
    highlights: [
      "Broadcasts new incidents and status changes to the right personnel in real time.",
      "Tracks assignments, responses, unread notifications, and emergency statistics.",
      "Supports evidence uploads, filtered reports, and rate-limited public submissions.",
    ],
    tags: ["React", "Node.js", "MongoDB", "Socket.IO", "Express.js", "Mongoose", "Cloudinary", "JWT"],
    images: [
      { src: cloudinary("v1786709065/Screenshot_2026-08-14_200331_seydar.png"), alt: "Lagundi landing page" },
      { src: cloudinary("v1786709065/Screenshot_2026-08-14_200411_f5vux9.png"), alt: "Lagundi report page" },
    ],
    sourceLabel: "Private team repository",
  },
  {
    slug: "barcen-census",
    categories: ["Public sector"],
    architecture: ["React + Material UI", "Express routes → services → repositories", "MongoDB"],
    status: "shipped",
    statusLabel: "Civic tech",
    title: "BARCEN Census Platform",
    summary: "Offline-first census and resident records system for barangay staff.",
    highlights: [
      "Restructures the backend into maintainable route, service, and repository layers.",
      "Enforces server-side roles, signed authentication, and secure password storage.",
      "Improves resident workflows with validation, search, pagination, and consistent errors.",
    ],
    tags: ["React", "Node.js", "MongoDB", "Express.js", "Material UI"],
    images: [
      { src: cloudinary("v1786708786/Screenshot_2026-08-14_195912_lxk2az.png"), alt: "BARCEN login page" },
    ],
    sourceLabel: "Private team repository",
  },
];
