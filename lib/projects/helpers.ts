
import type { Tech } from "./types";

export const createTech = (
  name: string,
  role = "Technology used in the project.",
  why = "Included in the project's technology stack."
): Tech => ({
  name,
  role,
  why,
});

export const createStack = (names: string[]) =>
  names.map((name) => createTech(name));
