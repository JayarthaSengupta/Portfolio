
import type { Project } from "./types";

import { cognicare } from "./cognicare";
import { crowdchain } from "./crowdchain";
import { managequik } from "./managequik";
import { stockprediction } from "./stockprediction";
import { projectFive } from "./project-five";
import { projectSix } from "./project-six";
import { upcoming } from "./upcoming";

export const projects: Project[] = [
  cognicare,
  crowdchain,
  managequik,
  stockprediction,
  projectFive,
  projectSix,
  upcoming,
];

export type { Project, ProjectSection, Tech } from "./types";
