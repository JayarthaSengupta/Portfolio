// Single place to edit copy, links and projects. TODO markers = placeholders.

export const site = {
  name: "Jayartha Sengupta",
  role: "Software Engineering | AI & Machine Learning",
  tagline: "Conceptualising Ideas. Engineering Solutions.",
  // TODO: replace "#" with real URLs (email as "mailto:you@domain").
  links:
  { github: "https://github.com/JayarthaSengupta",
    linkedin: "https://www.linkedin.com/in/jayartha-sengupta/",
    email: "mailto:jayarthasen31@gmail.com" },
  // TODO: drop these PDFs into /public.
  resumes: [{ label: "Software Developer", href: "/JayarthaSengupta_CV.pdf" }],
};


export const contactIntro =
  "For enquiries, collaborations, or opportunities, feel free to reach out. I'm always open to conversations around software engineering and technology.";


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

export const landscape = [
  {
    label: "Languages & Frameworks",
    items: [
      "JavaScript","TypeScript","Python", "Java", "C++", "Solidity", 
      "React", "Next.js", "Node.js", "Express.js", "Tailwind CSS", "Ethers.js"
    ]
  },
  {
    label: "AI, ML, Data & Infrastructure",
    items: [
      "TensorFlow", "Keras", "Scikit-learn", "Seaborn", "SHAP", "Power BI", "MongoDB",
      "MySQL", "PostgreSQL", "Docker", "Git", "Linux", "Hardhat", "MetaMask", "IPFS"
    ]
  },
];
