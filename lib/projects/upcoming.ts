
import type { Project } from "./types";
import { createStack } from "./helpers";

export const upcoming: Project = {
  slug: "upcoming",
  name: "Upcoming Project",
  category: "Category",
  status: "In progress",
  summary: "Project details will be added as development progresses.",
  github: "#",

  stack: createStack([
    "Lorem",
    "Ipsum",
  ]),
};
