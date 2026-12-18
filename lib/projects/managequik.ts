
import type { Project } from "./types";
import { createTech } from "./helpers";

export const managequik: Project = {
  slug: "managequik",
  name: "ManageQuik",
  category: "Software Engineering · Data Analytics · Team Management",
  status: "Completed",

  summary:
    "A Flask-based team management platform featuring role-based access control, MySQL-backed member administration, and interactive performance analytics across multiple esports games.",

  cardSummary:
    "A Flask and MySQL team management platform with role-based permissions, multi-game performance tracking, and interactive analytics.",

  github: "https://github.com/JayarthaSengupta/ManageQuik",

  stack: [
    createTech(
      "Python",
      "Backend programming language.",
      "Handles application logic, input validation, authentication workflows, and performance data processing."
    ),
    createTech(
      "Flask",
      "Python web framework.",
      "Manages application routing, authentication, sessions, role-based authorization, and server-rendered pages."
    ),
    createTech(
      "MySQL",
      "Relational database management system.",
      "Stores member profiles, account credentials, designations, and game assignments."
    ),
    createTech(
      "MySQL Connector/Python",
      "Python database connectivity library.",
      "Connects the Flask backend to MySQL and handles database queries and transactions."
    ),
    createTech(
      "Pandas",
      "Python data analysis library.",
      "Loads, validates, and processes structured game performance records."
    ),
    createTech(
      "HTML5",
      "Frontend structure.",
      "Defines the application's pages, forms, dashboard elements, and data tables."
    ),
    createTech(
      "CSS3",
      "Frontend styling.",
      "Controls dashboard layouts, visual presentation, and responsive behaviour."
    ),
    createTech(
      "JavaScript",
      "Frontend application logic.",
      "Handles client-side input formatting and interactive chart initialization."
    ),
    createTech(
      "Jinja2",
      "Server-side templating engine.",
      "Renders dynamic HTML pages using application data and reusable Flask templates."
    ),
    createTech(
      "Chart.js",
      "JavaScript data visualization library.",
      "Visualizes historical rounds-won and rounds-lost statistics through interactive charts."
    ),
    createTech(
      "CSV",
      "Structured tabular data format.",
      "Maintains independent performance datasets for Valorant, CS:GO, and BGMI."
    ),
    createTech(
      "python-dotenv",
      "Environment configuration library.",
      "Loads database credentials and application settings from environment variables defined in a .env file."
    ),
  ],

  details: [
    {
      title: "Overview",
      paragraphs: [
        "ManageQuik is a Flask-based team management platform that combines member administration and performance tracking in a single workspace. It is designed around esports teams, where managers need to oversee team membership while tracking historical performance across multiple games.",
        "The application separates responsibilities through three user roles: Manager, In-Game Leader (IGL), and Gamer. Each role receives access to the member administration and performance management functionality appropriate to its responsibilities."
      ],
    },
    {
      title: "Architecture & Engineering",
      paragraphs: [
        "ManageQuik follows a server-rendered Flask architecture. The backend handles routing, authentication, session management, request validation, and role-based authorization, while Jinja2 templates generate the application's dynamic interfaces.",
        "Member information is maintained in a MySQL database, whereas game-specific performance records are processed and persisted through Pandas and CSV files. This separates account and membership management from the storage of historical game statistics.",
        "During authentication, the application retrieves the user's account details and game assignment from MySQL. Subsequent requests use the authenticated session and authorization logic to determine which dashboards, datasets, and operations the user can access."
      ],
      bullets: [
        "Backend: Flask handles routing, authentication, sessions, and application logic.",
        "Database: MySQL stores member profiles, designations, usernames, and game assignments.",
        "Data processing: Pandas loads, validates, and processes game performance records.",
        "Data persistence: Separate CSV datasets maintain performance records for each supported game.",
        "Templating: Jinja2 renders dynamic dashboards, member tables, and performance views.",
        "Visualization: Chart.js presents historical performance comparisons through interactive charts.",
        "Configuration: python-dotenv separates environment-specific settings and database credentials from application source code."
      ],
    },
    {
      title: "Role-Based Access Control",
      paragraphs: [
        "The application implements three distinct roles with different permissions. Rather than exposing the same functionality to every authenticated user, access is determined by both the user's designation and their assigned game.",
        "Managers have an administrative view of the platform, including member administration and access to all supported game datasets. IGLs can update performance records for their assigned game, while Gamers have read-only access to the performance information associated with their assignment."
      ],
      bullets: [
        "Manager: Access to member administration and performance datasets across all supported games.",
        "IGL: Access to assigned game records, including authorized performance updates.",
        "Gamer: Read-only access to the performance dashboard for the assigned game.",
        "Game restrictions: IGLs and Gamers cannot access datasets outside their assigned game.",
        "Route protection: Authentication and role-based authorization restrict access to protected application routes."
      ],
    },
    {
      title: "Performance Tracking & Analytics",
      paragraphs: [
        "ManageQuik maintains independent performance datasets for Valorant, CS:GO, and BGMI. Authorized users can review historical records through structured tables and interactive visualizations.",
        "The performance dashboards present summary statistics alongside historical comparisons of rounds won and rounds lost. Chart.js transforms the underlying records into interactive visual representations, making performance trends easier to review.",
        "Authorized users can submit new performance records through the application. The backend validates incoming values and persists accepted updates to the corresponding game-specific CSV dataset."
      ],
      bullets: [
        "Independent performance datasets for Valorant, CS:GO, and BGMI.",
        "Summary statistics for reviewing historical team performance.",
        "Interactive rounds-won versus rounds-lost charts.",
        "Structured tables for browsing historical performance records.",
        "Record-entry forms for authorized performance updates.",
        "Persistent CSV-based updates across application sessions."
      ],
    },
    {
      title: "Member Administration & Data Management",
      paragraphs: [
        "Member administration is backed by MySQL, which maintains account information, designations, and game assignments. Managers can view registered members and create new accounts through the application interface.",
        "The application coordinates two different storage mechanisms: MySQL for member and account information, and CSV files for game performance records. This requires the backend to handle database operations and file-based data persistence through separate application responsibilities.",
        "Input validation is applied to account creation and performance updates to maintain expected data formats and prevent invalid records from being persisted."
      ],
      bullets: [
        "View registered team members and their account information.",
        "Create member accounts with assigned designations and game access.",
        "Validate unique account identifiers and required member information.",
        "Validate performance record dates and numeric statistics.",
        "Use parameterized SQL queries for database insertion.",
        "Handle database transactions and rollback on failed operations."
      ],
    },
    {
      title: "Security & Application Reliability",
      paragraphs: [
        "The application uses session-based authentication to maintain user login state and protected routes to restrict access to authenticated users. Role and game assignment checks provide additional authorization boundaries for administrative and performance-management operations.",
        "POST requests are protected through CSRF validation, while application inputs undergo validation before being used in database operations or persisted performance records. Database credentials and application configuration are loaded from environment variables rather than being embedded directly in the source code."
      ],
      bullets: [
        "Session-based authentication and protected application routes.",
        "Role-based and game-specific authorization checks.",
        "CSRF protection for POST requests.",
        "Parameterized database queries.",
        "Input validation for member information and performance records.",
        "Environment-based configuration through python-dotenv."
      ],
    },
    {
      title: "Engineering Focus & Learnings",
      paragraphs: [
        "A key engineering consideration was coordinating role-based access across different application workflows while ensuring that users could only interact with the data permitted by their assignments. This required authorization checks to account for both user designation and game access.",
        "Another consideration was maintaining consistency across MySQL-backed member records and independent CSV-based performance datasets. The application uses separate modules for database operations and game data processing, keeping these responsibilities distinct.",
        "The project provided practical experience in building a server-rendered web application, implementing authorization workflows, integrating relational databases, processing structured datasets, and presenting historical data through interactive visualizations."
      ],
      bullets: [
        "Flask routing, authentication, session management, and server-side rendering.",
        "Role-based access control and game-specific authorization.",
        "MySQL integration, parameterized queries, and transaction handling.",
        "Pandas-based data processing and CSV persistence.",
        "Interactive data visualization using Chart.js.",
        "Request validation and CSRF protection.",
        "Separation of application responsibilities into reusable modules."
      ],
    },
  ],

  media: {
    cardImage: {
      src: "/projects/managequik/screenshots/LoginPage.png",
      alt: "ManageQuik application login page",
      title: "ManageQuik"
    },

    screenshots: [
      {
        src: "/projects/managequik/screenshots/LoginPage.png",
        alt: "ManageQuik login interface",
        title: "Login Page",
        caption: "The authentication interface through which team members access their role-specific dashboards."
      },
      {
        src: "/projects/managequik/screenshots/ValorantDashboard.png",
        alt: "ManageQuik Valorant dashboard",
        title: "Valorant Dashboard",
        caption: "The performance dashboard displaying Valorant team statistics and historical performance analytics."
      },
      {
        src: "/projects/managequik/screenshots/CSGODashboard.png",
        alt: "ManageQuik CS:GO dashboard",
        title: "CS:GO Dashboard",
        caption: "The CS:GO performance dashboard with historical statistics and interactive visualizations."
      },
      {
        src: "/projects/managequik/screenshots/AddGameRecord.png",
        alt: "ManageQuik add game record interface",
        title: "Add Game Record",
        caption: "The form used by authorized users to submit new game performance records."
      },
      {
        src: "/projects/managequik/screenshots/MemberDB.png",
        alt: "ManageQuik member database",
        title: "Member Database",
        caption: "The member administration interface displaying registered accounts and account management functionality."
      }
    ],
  },
};
