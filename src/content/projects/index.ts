/**
 * @file Project list of the portfolio.
 *
 * To add a project: create `<slug>.ts` in this folder (type `Project`) and
 * add it to the array below. The order does not matter: projects are sorted
 * from most recent to oldest.
 */

import { sortProjects } from "@/lib/projects";
import { deeplTranslationTool } from "./deepl-translation-tool";
import { qampus } from "./qampus";
import { schoolCapstone } from "./school-capstone";

/** Every project, sorted from most recent to oldest. */
export const projects = sortProjects([
  qampus,
  deeplTranslationTool,
  schoolCapstone,
]);
