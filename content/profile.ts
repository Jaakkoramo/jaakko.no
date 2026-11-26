// All of the site's text lives in this file. Edit it to make the site yours.
// Entries marked `example: true` are placeholders: replace them with your own
// work (and delete the flag), or remove them.

export type Project = {
  title: string;
  year: string;
  description: string;
  tags: string[];
  href?: string; // live site
  repo?: string; // source code
  example?: boolean;
};

export type Job = {
  period: string;
  role: string;
  org: string;
  description: string;
  example?: boolean;
};

export const profile = {
  name: "Jaakko Ramo",
  initials: "JR",
  role: "Developer",
  siteUrl: "https://jaakko.no",

  // Leave empty ("") to hide the badge at the top of the page.
  availability: "Open to new projects",

  headline: {
    lead: "I build fast, thoughtful",
    emphasis: "things for the web.",
  },
  summary:
    "Portfolio of Jaakko Ramo: websites and web apps built with React, Next.js and Cloudflare.",
  intro:
    "I'm a developer who likes clean interfaces, quick load times and code that's easy to change. Here's some of what I've been working on.",

  about: [
    "Hi, I'm Jaakko. This is a placeholder introduction: write two or three sentences about who you are, how you got into building things and what you enjoy working on most.",
    "A second paragraph works well for what you're looking for next, the kind of people you like working with, or what you do when you're away from the keyboard.",
  ],

  skills: [
    { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    { group: "Platform", items: ["Cloudflare Workers", "Node.js", "Git & GitHub"] },
  ],

  projects: [
    {
      title: "jaakko.no",
      year: "2026",
      description:
        "This portfolio. A fully static Next.js 16 and React 19 site with a light and dark theme, styled with Tailwind CSS.",
      tags: ["Next.js", "React", "Tailwind CSS"],
      repo: "https://github.com/Jaakkoramo/jaakko.no",
    },
    {
      title: "Web app",
      year: "2025",
      description:
        "Example entry. Describe what you built, the problem it solved and your part in it, in a sentence or two.",
      tags: ["React", "TypeScript"],
      example: true,
    },
    {
      title: "Client website",
      year: "2025",
      description:
        "Example entry. Mention a result if you have one: faster load times, more sign-ups, a happy client.",
      tags: ["Next.js", "Cloudflare"],
      example: true,
    },
    {
      title: "Side project",
      year: "2024",
      description:
        "Example entry. Small experiments and open-source contributions are worth showing too.",
      tags: ["Open source"],
      example: true,
    },
  ] as Project[],

  experience: [
    {
      period: "2024 — Now",
      role: "Your current role",
      org: "Company",
      description: "Example entry. What you do there and what you're proud of.",
      example: true,
    },
    {
      period: "2022 — 2024",
      role: "Previous role",
      org: "Company",
      description: "Example entry. Keep each one to a sentence or two.",
      example: true,
    },
  ] as Job[],

  contact: {
    // Placeholder address: change it to one you actually read.
    email: "hello@jaakko.no",
    links: [{ label: "GitHub", href: "https://github.com/Jaakkoramo" }],
  },
};
