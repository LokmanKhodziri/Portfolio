import React from "react";
import styles from "./ProjectsStyles.module.css";
import ProjectsCard from "../common/ProjectsCard";
import Reveal from "../common/Reveal";

const projects = [
  {
    src: "/projects/shiftlet-roster.webp",
    link: "https://shiftlet-calendar.vercel.app/",
    title: "Shiftlet",
    role: "Mobile + Web · Live product",
    summary:
      "Offline-first shift calendar for Malaysian rotating-shift workers — rotation patterns, overtime, paydays, public holidays, and leave on device. Now on web too, with home-screen widgets, PDF/CSV work reports, overtime analytics, calendar sync, and optional Free/Plus cloud backup.",
    stack: ["Expo", "React Native", "Zustand", "SQLite", "Supabase"],
    featured: true,
  },
  {
    src: "/projects/merapu-developer.webp",
    link: "https://merapu-developer.vercel.app/",
    title: "Merapu Developer",
    role: "Studio · Live site",
    summary:
      "Independent app studio site and home for Shiftlet and Musafir-Go — editorial case studies, product storytelling, and a custom responsive design system. Hand-built with semantic HTML, CSS, and a small vanilla JS layer, deployed statically on Vercel.",
    stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
  },
  {
    src: "/projects/musafirgo.webp",
    link: "https://musafirgo.vercel.app/",
    title: "Musafir-Go",
    role: "Fullstack · Live product",
    summary:
      "Muslim-friendly travel planner with day-by-day itineraries, prayer times, nearby mosques and halal spots, group expenses, and offline-first maps. Installable PWA plus an Android Play Store build, backed by an Express + Prisma API on Neon Postgres.",
    stack: ["Next.js", "Express.js", "Prisma", "Neon", "MapLibre", "Tailwind CSS"],
  },
  {
    src: "/projects/caripart.webp",
    link: "https://caripart.vercel.app/",
    title: "CariPart",
    role: "Fullstack · Live product",
    summary:
      "PC parts price comparison for Malaysian marketplaces. Import Shopee and Lazada exports, normalize messy titles into canonical parts, review unmatched listings, and track MYR price trends and MSRP margins across platforms.",
    stack: [
      "Next.js",
      "Clerk",
      "MongoDB",
      "Prisma",
      "TanStack Query",
      "Zod",
      "Tremor",
    ],
  },
  {
    src: "/projects/service-flow.webp",
    link: "https://github.com/LokmanKhodziri/service-flow",
    title: "ServiceFlow",
    role: "Fullstack · SaaS",
    summary:
      "Operations platform for field-service businesses — customers, scheduled jobs, invoice PDFs, Stripe Checkout, and multi-tenant RBAC. NestJS API with a Next.js shell, PostgreSQL via Prisma, and unit + e2e tests.",
    stack: ["NestJS", "Next.js", "PostgreSQL", "Prisma", "Stripe", "Vitest"],
  },
  {
    src: "/projects/expense-tracker.webp",
    link: "https://github.com/LokmanKhodziri/capstone_project",
    title: "ExpenseTracker",
    role: "Fullstack · Capstone",
    summary:
      "Expense tracking app from a Java full-stack programme — React client on a Spring Boot + MySQL API, with JWT/BCrypt auth, seeded admin and user roles, Docker Compose, H2-backed tests, and a Jenkins CI pipeline.",
    stack: ["Spring Boot", "Java", "MySQL", "React", "Docker", "Jenkins"],
  },
  {
    src: "/projects/bebilis.webp",
    link: "https://demo-bebilis-yard.vercel.app/",
    title: "Bebilis Yard Demo",
    role: "Client work · Demo",
    summary:
      "Marketing demo for a real resort client — mobile-first pages for rooms, activities, gallery, and location, with WhatsApp booking. Built as a reusable React + Vite frontend deployed on Vercel.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
  },
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className={styles.container}>
      <Reveal>
        <div className="sectionHeader">
          <p className="sectionEyebrow">Selected work</p>
          <h2 className="sectionTitle">Projects that ship end to end</h2>
          <p className="sectionSubtitle">
            APIs, data models, auth, and interfaces — built as real products,
            not isolated UI pages.
          </p>
        </div>
      </Reveal>

      <div className={styles.projectsContainer}>
        {projects.map((project, index) => (
          <Reveal
            key={project.title}
            delayMs={index * 60}
            className={project.featured ? styles.featuredSlot : undefined}
          >
            <ProjectsCard {...project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Projects;
