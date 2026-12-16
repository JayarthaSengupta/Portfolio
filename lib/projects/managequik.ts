
import type { Project } from "./types";
import { createStack } from "./helpers";

export const managequik: Project = {
  slug: "managequik",
  name: "ManageQuik",
  category: "Python · Database · Analytics",
  status: "Completed",
  summary: "TODO: Add the actual ManageQuik project description.",
  github: "#",

  stack: createStack([
    "Python",
    "MySQL",
    "Pandas",
    "Matplotlib",
  ]),
};
