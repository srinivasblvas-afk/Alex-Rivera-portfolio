export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  accent: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export const portfolioData = {
  name: "Alex Rivera",
  role: "Full-Stack Developer & UI Designer",
  availability: "Available for freelance & full-time roles",
  tagline:
    "I design and build fast, accessible web applications with clean architecture and thoughtful user interfaces.",
  location: "San Francisco, CA",
  email: "alex.rivera@example.com",
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "X / Twitter", href: "https://x.com" },
  ],
  about: {
    paragraphs: [
      "I'm a full-stack engineer with a strong focus on product craft, performance, and developer experience. Over the past 5+ years, I've partnered with startups and product teams to turn complex workflows into intuitive web software.",
      "My work bridges visual design and systems engineering—from component libraries and micro-interactions in React and Tailwind CSS to resilient APIs, edge caching, and database modeling.",
    ],
    highlights: [
      { label: "Experience", value: "5+ Years" },
      { label: "Projects Shipped", value: "30+" },
      { label: "Focus", value: "Next.js & TypeScript" },
      { label: "Based In", value: "San Francisco, CA" },
    ],
  },
  projects: [
    {
      id: "pulse-analytics",
      title: "Pulse Analytics",
      category: "SaaS Dashboard",
      description:
        "A real-time product analytics platform with custom funnel builders, cohort retention charts, and sub-second query filtering.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
      accent: "from-indigo-500/25 via-sky-500/15 to-transparent",
    },
    {
      id: "forma-ui",
      title: "Forma Design System",
      category: "Component Library",
      description:
        "An accessible, zero-runtime UI kit featuring 40+ composable primitives, keyboard navigation, and automated visual regression tests.",
      tags: ["React", "Radix UI", "Tailwind v4", "Storybook"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
      accent: "from-emerald-500/25 via-teal-500/15 to-transparent",
    },
    {
      id: "relay-notes",
      title: "Relay Workspace",
      category: "Collaborative App",
      description:
        "A multiplayer markdown workspace with instant sync, slash commands, and offline-first local storage for engineering teams.",
      tags: ["Next.js", "WebSockets", "CRDTs", "Node.js"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
      accent: "from-amber-500/25 via-rose-500/15 to-transparent",
    },
  ] satisfies Project[],
  skills: [
    {
      category: "Frontend",
      description: "Interfaces, state, and design systems",
      items: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "HTML & CSS",
        "Framer Motion",
      ],
    },
    {
      category: "Backend & Data",
      description: "APIs, persistence, and runtime performance",
      items: [
        "Node.js",
        "PostgreSQL",
        "REST & GraphQL",
        "Prisma",
        "Redis",
        "Auth & Security",
      ],
    },
    {
      category: "Tooling & Craft",
      description: "Testing, deployment, and collaboration",
      items: [
        "Git & GitHub",
        "Vercel",
        "Docker",
        "Playwright",
        "Figma",
        "CI/CD",
      ],
    },
  ] satisfies SkillGroup[],
};
