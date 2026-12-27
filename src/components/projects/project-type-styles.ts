/**
 * @file Styles shared by the components that show a project's type.
 */

import type { ProjectType } from "@/types/project";

/**
 * Decorative background color of each project type (card stripe, filter dot).
 * Never use it behind text: its contrast is not checked.
 */
export const projectTypeInkClasses: Record<ProjectType, string> = {
  professional: "bg-professional-ink",
  academic: "bg-academic-ink",
  personal: "bg-personal-ink",
};
