import { describe, expect, it } from "vitest";
import type { ResumeFile } from "@/types/profile";
import { orderResumesByLocale } from "./resumes";

const french: ResumeFile = { language: "fr", href: "/cv/fr.pdf" };
const english: ResumeFile = { language: "en", href: "/cv/en.pdf" };

describe("orderResumesByLocale", () => {
  it("puts the résumé in the current language first", () => {
    expect(orderResumesByLocale([french, english], "en")).toEqual([
      english,
      french,
    ]);
  });

  it("keeps the order when the current language is already first", () => {
    expect(orderResumesByLocale([french, english], "fr")).toEqual([
      french,
      english,
    ]);
  });

  it("does not mutate the input", () => {
    const input = [french, english];
    orderResumesByLocale(input, "en");
    expect(input).toEqual([french, english]);
  });
});
