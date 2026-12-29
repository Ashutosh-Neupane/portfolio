export const profile = {
  name: "Ashutosh Neupane",
  email: "ashutoshneupane495@gmail.com",
  phone: "+977 9844646613",
  github: "https://github.com/Ashutosh-Neupane",
  linkedin: "https://www.linkedin.com/in/ashutosh-neupane-1b0264283",
  url: "https://portfolio-ashutosh-neupane.vercel.app",
}

export type CaseStudy = {
  title: string
  summary: string
  description: string
  points: string[]
  stack: string
  image: { src: string; alt: string; width: number; height: number }
  href: string
}

export const caseStudies: CaseStudy[] = [
  {
    title: "Nepal Civic",
    summary: "Grievance platform for Nepal's federal structure",
    description:
      "Citizens report broken roads, water supply or waste in Nepali or English. The grievance goes to their ward office and moves up a level each time a deadline is missed.",
    points: [
      "Covers all 7 provinces, 77 districts, 753 local levels and 6,743 wards",
      "The API limits every officer to their own area",
      "Phone OTP sign-in, Bikram Sambat dates and a full Nepali interface",
      "238 backend tests",
    ],
    stack: "React, TypeScript, Node.js, Express, PostgreSQL, Leaflet",
    image: {
      src: "/projects/nepal-civic-dashboard.jpg",
      alt: "Nepal Civic dashboard for a municipal officer, showing overdue grievances and an action queue",
      width: 1440,
      height: 900,
    },
    href: "https://github.com/Ashutosh-Neupane/nepal-civic",
  },
  {
    title: "Nepal Case Management",
    summary: "Financial-crime investigation, from bank report to agency",
    description:
      "Banks file suspicious transaction reports. Five detection rules raise alerts, analysts investigate, and a second supervisor has to approve before a case leaves the building.",
    points: [
      "The officer who submits a case can never approve it",
      "A money-flow network links suspects through shared counterparties",
      "Rs 10 lakh cash threshold, structuring and dormant-account rules",
      "Unit tests for the rules, end-to-end tests for the API",
    ],
    stack: "NestJS, Prisma, PostgreSQL, React, TanStack Query",
    image: {
      src: "/projects/case-management-dashboard.jpg",
      alt: "Case management dashboard for a supervisor, showing alert trends and case deadlines",
      width: 1440,
      height: 900,
    },
    href: "https://github.com/Ashutosh-Neupane/nepal-case-management",
  },
  {
    title: "Crema",
    summary: "A modern desk for the Frappe framework",
    description:
      "A Next.js replacement for Frappe Desk that runs any Frappe v16 site, ERPNext included, with no per-app code. It runs the site's own scripts, so existing forms and workflows keep working.",
    points: [
      "Forms, lists, Kanban, calendar, Gantt, tree and report views",
      "Runs Frappe client scripts unchanged",
      "Field-level permissions and workflows",
      "52 end-to-end suites against a live ERPNext site",
    ],
    stack: "Next.js, React, TypeScript, Tailwind, Frappe, Playwright",
    image: {
      src: "/projects/crema-form.jpg",
      alt: "Crema showing an ERPNext sales order form",
      width: 1440,
      height: 900,
    },
    href: "https://github.com/Ashutosh-Neupane/crema-desk",
  },
]

export const clientWork = [
  { name: "Hamaglobal", what: "Corporate and B2B site. Frontend components and API integration, as part of a team." },
  { name: "Shiva Shakti", what: "Point-of-sale module for retail and inventory." },
  { name: "Chadet Cosmetics", what: "Online shop with product listing, cart and checkout." },
  { name: "Indu Groceries", what: "Grocery ordering with an integrated cart." },
  { name: "Tara Nepal", what: "Website for a local organization." },
  { name: "Lungta", what: "Business website, designed and built in Next.js." },
]

export const otherProjects = [
  {
    name: "Sudha POS",
    what: "Bilingual point of sale for Nepali shops, with roles, inventory and a khata ledger.",
    href: "https://github.com/Ashutosh-Neupane/responsive-pos",
  },
  {
    name: "Sentinel OSINT",
    what: "Research console with server-side search adapters, entity resolution and risk scoring.",
    href: "https://github.com/Ashutosh-Neupane/sentinel-osnit-intel",
  },
  {
    name: "School Management",
    what: "School administration built as a Frappe app.",
    href: "https://github.com/Ashutosh-Neupane/schoolManagementSystemusingfrappe",
  },
]

export const tools = [
  { area: "Frontend", list: "Next.js, React, TypeScript, Tailwind, Chakra UI, React Query, Zustand" },
  { area: "Backend", list: "Frappe / ERPNext, Node.js, NestJS, Express, Python, Prisma" },
  { area: "Data", list: "PostgreSQL, MariaDB, MongoDB, Redis" },
  { area: "Delivery", list: "Docker, Playwright, Git" },
]
