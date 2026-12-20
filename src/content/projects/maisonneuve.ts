/**
 * @file School and program shared by the academic projects made at
 * Collège de Maisonneuve.
 */

import type { AcademicProject } from "@/types/project";

/** School and program of the web design and programming AEC. */
export const maisonneuveProgram: Pick<AcademicProject, "school" | "program"> = {
  school: "Collège de Maisonneuve",
  program: {
    fr: "AEC Conception et programmation de sites Web",
    en: "AEC in Website Design and Programming",
  },
};
