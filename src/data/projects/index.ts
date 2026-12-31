import type { Category, Project } from "../types";
import { harbor } from "./harbor";
import { others } from "./others";
import { pulse } from "./pulse";
import { valueye } from "./valueye";
import { verity } from "./verity";

export const projects: Project[] = [valueye, verity, pulse, harbor, ...others];
export const featured = projects.filter((p) => p.featured);
export const categories: Category[] = [
  "Software Engineering",
  "AI Engineering",
  "Data Engineering",
  "Research",
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
