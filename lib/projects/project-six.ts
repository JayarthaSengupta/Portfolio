
import type { Project } from "./types";
import { createStack } from "./helpers";

export const projectSix: Project = {
  slug: "project-six",
  name: "Project Six",
  category: "Category",
  status: "Completed",
  summary: "TODO: Add project description.",
  github: "#",

  stack: createStack([
    "Lorem",
    "Ipsum",
  ]),
};
