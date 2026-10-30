export type Accent = "violet" | "cyan" | "pink" | "emerald" | "amber" | "indigo";

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  stack: string[];
  highlights: string[];
  metrics: { label: string; value: string }[];
  image: string;
  accent: Accent;
  featured: boolean;
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "lead-calculators",
    title: "Lead Calculators",
    category: "Web Application",
    year: "2024",
    summary: "Next.js front end backed by a Laravel API for lead and cost calculations.",
    description:
      "A calculator platform where a Next.js interface drives a Laravel back end. The API owns the calculation rules and persistence, so the results stay consistent across every entry point.",
    stack: ["Next.js", "Laravel", "JavaScript", "MySQL"],
    highlights: [
      "Next.js front end talking to a Laravel API over a typed contract",
      "Calculation logic kept server-side so rules stay in one place",
      "Responsive interface built for desktop and mobile sales teams",
    ],
    metrics: [
      { label: "Stack", value: "Next.js" },
      { label: "API", value: "Laravel" },
      { label: "Live", value: "Yes" },
    ],
    image: "/projects/lumen-commerce.svg",
    accent: "violet",
    featured: true,
    liveUrl: "https://app.leadcalculators.com",
  },
  {
    slug: "hris-plus",
    title: "HRIS Plus",
    category: "HR Management",
    year: "2024",
    summary: "Human resource management platform for employee records and admin workflows.",
    description:
      "An HR system covering the employee lifecycle — records, documentation and day-to-day admin tasks — built for teams that were previously managing the same information in spreadsheets.",
    stack: ["Laravel", "PHP", "MySQL", "AJAX"],
    highlights: [
      "Employee records, documents and reporting in one admin interface",
      "Role-based access so HR staff only see the data their role allows",
      "Live at both a primary and an alternate domain for product and client use",
    ],
    metrics: [
      { label: "Platform", value: "Laravel" },
      { label: "Domains", value: "2" },
      { label: "Live", value: "Yes" },
    ],
    image: "/projects/orbit-analytics.svg",
    accent: "cyan",
    featured: true,
    liveUrl: "https://hrisplus.com",
  },
  {
    slug: "atlantis-decora",
    title: "Atlantis Decora",
    category: "Multi-Vendor E-commerce",
    year: "2024",
    summary: "Marketplace where multiple vendors list and sell their own products.",
    description:
      "A multi-vendor commerce platform. Each vendor manages its own catalogue, pricing and orders, while a shared Laravel back end handles customers, checkout and platform-level rules.",
    stack: ["Laravel", "PHP", "MySQL", "Bootstrap", "jQuery"],
    highlights: [
      "Per-vendor catalogues, pricing and order management",
      "Shared checkout and customer accounts across the marketplace",
      "Vendor-facing admin screens inside a single Laravel application",
    ],
    metrics: [
      { label: "Vendors", value: "Multi" },
      { label: "Stack", value: "Laravel" },
      { label: "Live", value: "Yes" },
    ],
    image: "/projects/verve-storefront.svg",
    accent: "pink",
    featured: true,
    liveUrl: "https://atlantisdecora.com",
  },
  {
    slug: "stution-saas",
    title: "Stution",
    category: "Laravel SaaS",
    year: "2023",
    summary: "School, course and tuition management delivered as a multi-tenant SaaS.",
    description:
      "A tuition platform for educational institutions — student enrolment, course and batch management, fee collection and attendance, with tenant isolation so every school runs on its own data.",
    stack: ["Laravel", "PHP", "MySQL", "AJAX", "Bootstrap"],
    highlights: [
      "Multi-tenant architecture running many institutions on one codebase",
      "Students, batches, fees and attendance in a single system",
      "Admin and guardian-facing views over the same underlying data",
    ],
    metrics: [
      { label: "Model", value: "SaaS" },
      { label: "Modules", value: "School · Course · Tuition" },
      { label: "Live", value: "Yes" },
    ],
    image: "/projects/nimbus-api.svg",
    accent: "emerald",
    featured: true,
    liveUrl: "https://app.stution.com",
  },
  {
    slug: "reunion-events",
    title: "Reunion",
    category: "Laravel SaaS",
    year: "2023",
    summary: "Event management system for bookings, schedules and attendees.",
    description:
      "An event platform covering the full lifecycle — listing events, taking registrations, tracking attendance and notifying guests — built as a Laravel SaaS product for organisers.",
    stack: ["Laravel", "PHP", "MySQL", "AJAX"],
    highlights: [
      "Event listings with registration and ticket handling built in",
      "Attendee tracking and scheduling for organisers",
      "Multi-tenant Laravel foundation ready for white-label deployments",
    ],
    metrics: [
      { label: "Model", value: "SaaS" },
      { label: "Stack", value: "Laravel" },
      { label: "Live", value: "Yes" },
    ],
    image: "/projects/atlas-booking.svg",
    accent: "amber",
    featured: true,
    liveUrl: "https://reunion.com.bd",
  },
  {
    slug: "epikdesk-tasks",
    title: "EpikDesk",
    category: "Laravel SaaS",
    year: "2023",
    summary: "Task management system for tracking work, owners and deadlines.",
    description:
      "A workspace for teams to assign, prioritise and close out work. Projects, tasks and their status live in one Laravel SaaS application with a web client for every member of the team.",
    stack: ["Laravel", "PHP", "MySQL", "AJAX"],
    highlights: [
      "Project and task boards with assignment and status tracking",
      "SaaS deployment on a UAT environment for continuous client review",
      "Laravel back end with a responsive front end",
    ],
    metrics: [
      { label: "Model", value: "SaaS" },
      { label: "Env", value: "UAT" },
      { label: "Live", value: "Yes" },
    ],
    image: "/projects/pulse-status.svg",
    accent: "indigo",
    featured: true,
    liveUrl: "https://uat.epikdesk.com",
  },
  {
    slug: "classifier-ads",
    title: "Classifier Ads",
    category: "Classifieds Platform",
    year: "2023",
    summary: "Classified listings platform where sellers post and buyers browse.",
    description:
      "A classifieds marketplace handling listings, category browsing, seller accounts and contact flows — the kind of product where search and listing quality decide whether it works at all.",
    stack: ["Laravel", "PHP", "MySQL", "JavaScript"],
    highlights: [
      "Listing creation, category browsing and search for classified ads",
      "Seller accounts with management of their own postings",
      "Contact flow between buyers and sellers built into the listing",
    ],
    metrics: [
      { label: "Stack", value: "Laravel" },
      { label: "Type", value: "Marketplace" },
      { label: "Live", value: "Yes" },
    ],
    image: "/projects/lumen-commerce.svg",
    accent: "violet",
    featured: false,
    liveUrl: "https://classifier-ads.rkmahbub.com",
  },
  {
    slug: "courier-management",
    title: "Courier Management",
    category: "Logistics Software",
    year: "2023",
    summary: "Courier operations system for booking, tracking and delivery status.",
    description:
      "A system that carries a parcel from booking to doorstep. Orders are created, assigned and moved through status updates, with the customer able to follow where a shipment stands.",
    stack: ["Laravel", "PHP", "MySQL", "AJAX"],
    highlights: [
      "Booking flow with assignment and delivery status tracking",
      "Customer-facing shipment lookup for the tracking journey",
      "Admin reporting over orders, couriers and delivery performance",
    ],
    metrics: [
      { label: "Type", value: "Logistics" },
      { label: "Stack", value: "Laravel" },
      { label: "Live", value: "Yes" },
    ],
    image: "/projects/pulse-status.svg",
    accent: "cyan",
    featured: false,
    liveUrl: "https://courrier.mindconfirmation.site",
  },
  {
    slug: "bkpbd-hrm",
    title: "BKPBD HRM",
    category: "HR Management",
    year: "2022",
    summary: "Human resource management system running on its own admin panel.",
    description:
      "An HRM build with its own dedicated admin interface — personnel data, leave and reporting in a Laravel application structured around the organisation's internal processes.",
    stack: ["Laravel", "PHP", "MySQL"],
    highlights: [
      "Personnel records and HR workflows behind a dedicated admin panel",
      "Reporting over workforce data for management use",
      "Self-contained Laravel application with its own database and deployment",
    ],
    metrics: [
      { label: "Panel", value: "Dedicated" },
      { label: "Stack", value: "Laravel" },
      { label: "Live", value: "Yes" },
    ],
    image: "/projects/orbit-analytics.svg",
    accent: "pink",
    featured: false,
    liveUrl: "https://hrm.bkpbd.com",
  },
  {
    slug: "tourbite-tours",
    title: "Tourbite",
    category: "Tour Management",
    year: "2022",
    summary: "Tour and travel management platform for packages, bookings and itineraries.",
    description:
      "A tour platform that puts the catalogue, package details and booking journey in one place — built on Laravel so the booking flow and the tour content stay in step.",
    stack: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    highlights: [
      "Tour catalogue with packages and itinerary details",
      "Booking flow connecting customers to available departures",
      "Laravel application with an accessible, dependency-light front end",
    ],
    metrics: [
      { label: "Domain", value: "Travel" },
      { label: "Stack", value: "Laravel" },
      { label: "Live", value: "Yes" },
    ],
    image: "/projects/atlas-booking.svg",
    accent: "emerald",
    featured: false,
    liveUrl: "https://demo.tourbite.com.bd",
  },
  {
    slug: "krabe-group-store",
    title: "Krabe Group Store",
    category: "E-commerce Platform",
    year: "2022",
    summary: "Single-vendor online store with catalogue, cart and checkout.",
    description:
      "A straightforward e-commerce build for a single brand — product catalogue, cart, checkout and order handling — running on a Laravel storefront.",
    stack: ["Laravel", "PHP", "MySQL", "Bootstrap", "jQuery"],
    highlights: [
      "Product catalogue with category browsing and product detail pages",
      "Cart, checkout and order handling end to end",
      "Laravel storefront with Bootstrap-based admin screens",
    ],
    metrics: [
      { label: "Type", value: "Store" },
      { label: "Stack", value: "Laravel" },
      { label: "Live", value: "Yes" },
    ],
    image: "/projects/verve-storefront.svg",
    accent: "amber",
    featured: false,
    liveUrl: "https://www.krabegroup.com",
  },
  {
    slug: "pos-system",
    title: "POS System",
    category: "Point of Sale",
    year: "2021",
    summary: "Point of sale system for counter sales, stock and receipts.",
    description:
      "A retail point of sale built in CodeIgniter — fast enough for a busy counter, with products, stock movement, sales recording and receipt printing handled on the spot.",
    stack: ["CodeIgniter", "PHP", "MySQL", "JavaScript", "jQuery"],
    highlights: [
      "Fast counter workflow for billing and receipt printing",
      "Product and stock tracking tied to every sale recorded",
      "CodeIgniter application built for reliability over a long trading day",
    ],
    metrics: [
      { label: "Stack", value: "CodeIgniter" },
      { label: "Type", value: "POS" },
      { label: "Live", value: "Yes" },
    ],
    image: "/projects/nimbus-api.svg",
    accent: "indigo",
    featured: false,
    liveUrl: "https://pos.aestheticexcellenceltd.com",
  },
  {
    slug: "gbiotech-fishery",
    title: "Fishery Management",
    category: "Industry Software",
    year: "2021",
    summary: "Fishery management system for a commercial aquaculture operation.",
    description:
      "A management system for a fishery business — recording activity across the operation and giving the team one place to work from, built on Laravel with a dedicated admin panel.",
    stack: ["Laravel", "PHP", "MySQL"],
    highlights: [
      "Operational records kept in one place instead of scattered sheets",
      "Dedicated admin panel for managing data and access",
      "Laravel application sized for a working commercial operation",
    ],
    metrics: [
      { label: "Panel", value: "Dedicated" },
      { label: "Stack", value: "Laravel" },
      { label: "Live", value: "Yes" },
    ],
    image: "/projects/lumen-commerce.svg",
    accent: "emerald",
    featured: false,
    liveUrl: "https://admin.gbiotechbd.org",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
