export type Tech = {
  name: string;
  role: string;
  why: string;
};

export type ProjectSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type ProjectImage = {
  src: string;
  alt: string;
  title: string;
  caption?: string;
};

export type ProjectMedia = {
  cardImage?: ProjectImage;
  screenshots?: ProjectImage[];
  diagrams?: ProjectImage[];
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  status: "Completed" | "In progress";
  summary: string;
  cardSummary?: string;
  stack: Tech[];
  github: string;
  details?: ProjectSection[];
  media?: ProjectMedia;
};