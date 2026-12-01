// All editable content lives here. Replace the placeholders with real values.
export const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.";
export const SHORT = "Lorem ipsum";

// Vercel sets VERCEL_PROJECT_PRODUCTION_URL itself; set NEXT_PUBLIC_SITE_URL for a custom domain.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site = {
  name: "Jayartha Sengupta",
  // Real facts shown in the four corners of the hero.
  specs: ["B.E. Information Technology", "I²IT Pune", "Pune, India", "Class of 2026"],
  intro: LOREM,
  description: LOREM,
  resume: "/resume/resume.pdf",
  contacts: [
    { id: "email", label: "Email", value: "lorem.ipsum@example.com", href: "mailto:lorem.ipsum@example.com" },
    { id: "linkedin", label: "LinkedIn", value: "lorem-ipsum", href: "https://example.com/linkedin" },
    { id: "github", label: "GitHub", value: "lorem-ipsum", href: "https://example.com/github" },
  ],
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
];

export const footerNav = [...nav, { href: "/experience", label: "Experience" }, { href: "/contact", label: "Contact" }];

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  tags: string[];
  status: string;
  repo: string;
};

const project = (slug: string, name: string): Project => ({
  slug,
  name,
  category: SHORT,
  summary: LOREM,
  tags: ["Lorem", "Ipsum", "Dolor"],
  status: "Status: lorem",
  repo: "https://example.com/repository",
});

export const projects: Project[] = [
  project("cognicare", "CogniCare"),
  project("crowdchain", "CrowdChain"),
  project("managequik", "ManageQuik"),
  project("stockprediction", "StockPrediction"),
  // Placeholders: rename these two.
  project("project-five", "Project Five"),
  project("project-six", "Project Six"),
];

export const caseStudySections = [
  "Overview", "Problem Statement", "Proposed Solution", "Architecture", "Technology Stack",
  "Features", "Interactive Demo", "Engineering Challenges", "Results and Learnings", "Source Code",
];

export const aboutSections = ["Who I Am", "Education", "Technical Interests", "Development Philosophy"];

export const skillGroups = ["Languages", "Frontend", "Backend", "Databases", "AI / ML", "Blockchain", "Tools"].map(
  (title) => ({ title, items: ["Lorem", "Ipsum", "Dolor"] }),
);

type Entry = { title: string; meta: string; body: string };
const entry: Entry = { title: "Lorem ipsum dolor", meta: "Lorem 0000", body: LOREM };

// An empty array renders an empty state. Professional experience is left empty
// on purpose so the site never shows employment that does not exist.
export const experienceGroups: { title: string; entries: Entry[] }[] = [
  { title: "Education", entries: [entry] },
  { title: "Professional Experience", entries: [] },
  { title: "Certifications", entries: [entry, entry] },
  { title: "Achievements", entries: [entry] },
];
