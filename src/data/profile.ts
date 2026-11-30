/**
 * Single source of truth for non-translatable profile data.
 * Every fact here comes from the CVs in /public/cv (or from the owner's
 * explicit instructions, noted inline). Translatable copy lives in
 * src/messages/{es,en}.json.
 */

export const profile = {
  name: "José Ignacio Díaz Romero",
  /** Compact wordmark for very narrow screens. */
  shortName: "José I. Díaz Romero",

  location: {
    city: "Yerba Buena",
    region: "Tucumán",
    country: "Argentina",
  },

  contact: {
    email: "joseignaciodiazromero.dev@gmail.com",
    phoneDisplay: "+54 381 438 5138",
    phoneE164: "+543814385138",
    /** wa.me number, provided by the owner. */
    whatsapp: "5493814385138",
    linkedin: "https://www.linkedin.com/in/jose-ignacio-diaz-romero-219929339",
    github: "https://github.com/N4cH0Dev",
  },

  /** CV per active language. */
  cv: {
    es: "/cv/CV-Jose-Ignacio-Diaz-Romero-ES.pdf",
    en: "/cv/CV-Jose-Ignacio-Diaz-Romero-EN.pdf",
  },

  /** Roles, newest first. Dates are ISO year-month; formatted per locale in UI. */
  experience: [
    {
      id: "confluencia",
      company: "Confluencia IT",
      location: "Tucumán",
      kind: "corporate",
      start: "2026-03",
      end: "2026-09",
      stack: [
        "GeneXus 18",
        "REST APIs",
        "n8n",
        "Webhooks",
        "User Controls",
        "Redmine",
      ],
    },
    {
      id: "datamon",
      company: "Datamon Plus",
      location: "Tucumán",
      kind: "corporate",
      start: "2025-08",
      end: "2026-02",
      stack: [
        "GeneXus 8",
        "GeneXus 18",
        "GeneXus Server",
        "Jira",
        "Scrum",
        "Kanban",
      ],
    },
    {
      id: "fs",
      company: "FS",
      location: "Tucumán",
      kind: "autonomous",
      start: "2025-02",
      end: "2025-04",
      stack: ["GeneXus 18", "WorkWithPlus 15", "GAM", "MySQL"],
    },
    {
      id: "f9",
      company: "F9",
      location: "Tucumán",
      kind: "autonomous",
      start: "2024-03",
      end: "2024-12",
      stack: ["GeneXus 18 (Java)", "WorkWithPlus 15", "GAM", "MySQL"],
    },
  ],

  /** Documented case studies grounded 100% in the CV. */
  projects: [
    {
      id: "f9",
      index: "01",
      client: "F9",
      period: "2024",
      stack: ["GeneXus 18 (Java)", "WorkWithPlus 15", "GAM", "MySQL"],
    },
    {
      id: "fs",
      index: "02",
      client: "FS",
      period: "2025",
      stack: ["GeneXus 18", "WorkWithPlus 15", "GAM", "MySQL"],
    },
    {
      id: "datamon",
      index: "03",
      client: "Datamon Plus",
      period: "2025 - 2026",
      stack: ["GeneXus 8", "GeneXus 18", "GeneXus Server", "Jira", "Scrum"],
    },
    {
      id: "confluencia",
      index: "04",
      client: "Confluencia IT",
      period: "2026",
      stack: ["GeneXus 18", "REST APIs", "n8n", "Webhooks", "User Controls"],
    },
  ],

  education: [
    {
      id: "utn-tup",
      institution: "Universidad Tecnológica Nacional (UTN)",
      start: "2024-03",
      end: "2026-12",
      inProgress: true,
    },
    {
      id: "utn-ingenieria",
      institution: "Universidad Tecnológica Nacional (UTN)",
      inProgress: true,
    },
  ],

  certifications: [
    { id: "genexus-advanced", name: "GeneXus Advanced", code: "2025-38697" },
    { id: "genexus-core", name: "GeneXus Core", code: "2025-38484" },
  ],

  /** Skills grouped into the four architectural pillars. */
  stack: {
    fullstack: [
      "TypeScript",
      "JavaScript",
      "React",
      "Node.js",
      "Python",
      "Pandas",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap 5",
    ],
    enterprise: [
      "GeneXus 18",
      "GeneXus 17",
      "GeneXus 9",
      "GeneXus 8",
      "WorkWithPlus 15",
      "GAM",
      "GeneXus Server",
    ],
    dataArchitecture: [
      "MySQL",
      "PostgreSQL",
      "SQL Server",
      "MongoDB",
      "Webhooks",
    ],
    workflowAi: [
      "Scrum",
      "Kanban",
      "Jira",
      "Redmine",
      "Git",
      "GitHub",
      "Postman",
      "n8n",
      "Claude Code",
      "MCP",
    ],
  },
} as const;

export type Profile = typeof profile;
