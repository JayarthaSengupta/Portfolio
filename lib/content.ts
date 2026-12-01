// Single place to edit copy, links and projects. TODO markers = placeholders.

export const site = {
  name: "Jayartha Sengupta",
  role: "Software Engineering | AI & Machine Learning",
  tagline: "Building Intelligent Software. End-to-End.",
  // TODO: replace "#" with real URLs (email as "mailto:you@domain").
  links: { github: "#", linkedin: "#", email: "#" },
  // TODO: drop these PDFs into /public.
  resumes: [
    { label: "Software Developer", href: "/resume-sde.pdf" },
    { label: "AI/ML Engineer", href: "/resume-aiml.pdf" },
  ],
};

export const lorem =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.";

export type Tech = { name: string; role: string; why: string };
export type Project = {
  slug: string;
  name: string;
  category: string;
  status: "Completed" | "In progress";
  summary: string;
  stack: Tech[];
  github: string;
};

// TODO: real "role" and "why" per technology. Only write reasons you actually had.
const t = (name: string): Tech => ({
  name,
  role: "Lorem ipsum: what this technology did in the project.",
  why: "Lorem ipsum: why it was chosen over the alternatives.",
});

const short = "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.";

export const projects: Project[] = [
  { slug: "cognicare", name: "CogniCare", category: "Full-Stack · Healthcare · ML", status: "Completed", summary: short, github: "#",
    stack: ["Next.js", "Express", "MongoDB", "TypeScript", "Docker"].map(t) },
  { slug: "crowdchain", name: "CrowdChain", category: "Blockchain · Smart Contracts", status: "Completed", summary: short, github: "#",
    stack: ["Solidity", "Hardhat", "Ethers.js", "IPFS"].map(t) },
  { slug: "managequik", name: "ManageQuik", category: "Python · Database · Analytics", status: "Completed", summary: short, github: "#",
    stack: ["Python", "MySQL", "Pandas", "Matplotlib"].map(t) },
  { slug: "stockprediction", name: "StockPrediction", category: "Machine Learning · Time Series", status: "Completed", summary: short, github: "#",
    stack: ["Python", "TensorFlow", "Keras", "Scikit-learn"].map(t) },
  { slug: "project-five", name: "Project Five", category: "Category", status: "Completed", summary: short, github: "#",
    stack: ["Lorem", "Ipsum"].map(t) },
  { slug: "project-six", name: "Project Six", category: "Category", status: "Completed", summary: short, github: "#",
    stack: ["Lorem", "Ipsum"].map(t) },
  { slug: "upcoming", name: "Upcoming Project", category: "Category", status: "In progress", summary: short, github: "#",
    stack: ["Lorem", "Ipsum"].map(t) },
];

// TODO: validate every item against what you can defend in an interview.
export const landscape = [
  { label: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"] },
  { label: "Backend", items: ["Node.js", "Express", "Python", "Java"] },
  { label: "APIs & Integration", items: ["REST APIs", "Postman", "JWT", "Ethers.js", "Zod"] },
  { label: "Databases & Storage", items: ["MongoDB", "MySQL", "SQL", "IPFS"] },
  { label: "AI, ML & Data", items: ["TensorFlow", "Keras", "Scikit-learn", "Pandas", "NumPy", "Power BI"] },
  { label: "DevOps & Tooling", items: ["Docker", "Git", "GitHub Actions", "Hardhat"] },
  { label: "CS Foundations", items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"] },
];
