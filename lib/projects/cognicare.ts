import type { Project } from "./types";
import { createTech } from "./helpers";

export const cognicare: Project = {
  slug: "cognicare",
  name: "CogniCare",
  category: "Full-Stack · Healthcare · Machine Learning",
  status: "Completed",

  summary:
    "A cognitive screening platform exploring preliminary Alzheimer's risk assessment through structured cognitive tests, background risk profiling, and an independent machine learning workflow.",

  cardSummary:
    "A full-stack cognitive screening platform combining structured assessments, risk profiling, and machine learning research.",

  github: "https://github.com/JayarthaSengupta/CogniCare",

  stack: [
    createTech("Next.js", "Frontend framework.", "Structures the application interface."),
    createTech("TypeScript", "Typed development.", "Improves consistency and maintainability."),
    createTech("Tailwind CSS", "Styling.", "Supports responsive interface design."),
    createTech("shadcn/ui", "UI components.", "Provides reusable interface elements."),
    createTech("Framer Motion", "Animation.", "Supports interface transitions."),
    createTech("Node.js", "Backend runtime.", "Runs server-side application logic."),
    createTech("Express.js", "API framework.", "Handles REST endpoints and middleware."),
    createTech("MongoDB", "Database.", "Stores application data."),
    createTech("Mongoose", "Data modelling.", "Defines schemas and database interactions."),
    createTech("JWT", "Authentication.", "Supports token-based authentication."),
    createTech("bcrypt", "Password security.", "Hashes user passwords."),
    createTech("Zod", "Validation.", "Validates application inputs."),
    createTech("Python", "ML development.", "Runs the separate model development workflow."),
    createTech("SHAP", "Explainability.", "Examines feature contributions to model predictions."),
    createTech("Docker", "Containerisation.", "Supports consistent environments."),
    createTech("Turborepo", "Monorepo tooling.", "Coordinates tasks across the repository."),
  ],

  details: [
    {
      title: "Overview",
      paragraphs: [
        "Developed as a final-year project at I²IT, Pune, CogniCare explores how digital tools can make preliminary cognitive screening more accessible and structured.",
        "It combines a guided cognitive assessment with background risk profiling, bringing both into a central dashboard. The platform is designed to organise assessment information, not replace professional clinical evaluation.",
      ],
    },
    {
      title: "Architecture & Engineering",
      paragraphs: [
        "The application follows a modular monorepo structure. A Next.js frontend communicates with a Node.js and Express REST API, while MongoDB and Mongoose provide persistent data storage.",
        "The backend includes JWT authentication, password hashing, schema-based input validation, rate limiting, and security middleware. The frontend, backend, and Python training environment are maintained as separate parts of the project.",
      ],
      bullets: [
        "Frontend: assessment interfaces and dashboard.",
        "Backend: REST APIs, authentication, validation, and application logic.",
        "Database: persistent storage through MongoDB and Mongoose.",
        "Infrastructure: Docker and Turborepo-based project tooling.",
      ],
    },
    {
      title: "Machine Learning",
      paragraphs: [
        "A separate Python workflow covers data preprocessing, feature engineering, model training, and evaluation. SHAP-based methods are used to examine how input features contribute to model predictions.",
        "This training and experimentation workflow is maintained independently from the main web application; it is not presented here as an integrated live prediction service.",
      ],
    },
    {
      title: "Engineering Focus",
      paragraphs: [
        "The main engineering work involved separating application responsibilities within a monorepo, connecting the frontend to a REST-based backend, and establishing secure handling of user data.",
        "The project also brought full-stack development and machine learning experimentation together while keeping model development separate from the application layer.",
      ],
    },
    {
      title: "Disclaimer",
      paragraphs: [
        "CogniCare is an educational and research-oriented project. Its assessments and risk indicators are for preliminary screening exploration only and are not clinically validated diagnostic tools or a substitute for professional medical advice.",
      ],
    },
  ],

  media: {
    cardImage: {
      src: "/projects/cognicare/screenshots/home-page.png",
      alt: "CogniCare Home Page",
      title: "Home Page",
    },

    screenshots: [
      {
        src: "/projects/cognicare/screenshots/dashboard.png",
        alt: "CogniCare dashboard showing the assessment overview",
        title: "Application Dashboard",
        caption: "A central view for accessing and tracking the screening workflow.",
      },
      {
        src: "/projects/cognicare/screenshots/cognitive-assessment.png",
        alt: "CogniCare cognitive assessment interface",
        title: "Cognitive Assessment",
        caption: "A guided interface for the cognitive assessment.",
      },
      {
        src: "/projects/cognicare/screenshots/background-risk-assessment.png",
        alt: "CogniCare background risk assessment form",
        title: "Background Risk Profile",
        caption: "Structured collection of background risk factors.",
      },
      {
        src: "/projects/cognicare/screenshots/prediction-result.png",
        alt: "CogniCare assessment result screen",
        title: "Assessment Result",
        caption: "The result interface presenting assessment information.",
      },
    ],

    diagrams: [
      {
        src: "/projects/cognicare/diagrams/system-architecture.svg",
        alt: "CogniCare system architecture diagram",
        title: "System Architecture",
        caption:
          "The relationship between the frontend, backend, database, and separate ML workflow.",
      },
      {
        src: "/projects/cognicare/diagrams/ml-pipeline.svg",
        alt: "CogniCare machine learning pipeline diagram",
        title: "Machine Learning Pipeline",
        caption:
          "The separate workflow for preprocessing, feature engineering, training, and evaluation.",
      },
    ],
  },
};