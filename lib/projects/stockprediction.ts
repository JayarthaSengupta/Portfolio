
import type { Project } from "./types";
import { createStack } from "./helpers";

export const stockprediction: Project = {
  slug: "stockprediction",
  name: "StockPrediction",
  category: "Machine Learning · Time Series",
  status: "Completed",
  summary: "TODO: Add the actual StockPrediction project description.",
  github: "#",

  stack: createStack([
    "Python",
    "TensorFlow",
    "Keras",
    "Scikit-learn",
  ]),
};
