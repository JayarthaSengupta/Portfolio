
import type { Project } from "./types";
import { createStack } from "./helpers";

export const projectFive: Project = {
  slug: "project-five",
  name: "Project Five",
  category: "Category",
  status: "Completed",
  summary: "TODO: Add project description.",
  github: "#",

  stack: createStack([
    "Lorem",
    "Ipsum",
  ]),
};
