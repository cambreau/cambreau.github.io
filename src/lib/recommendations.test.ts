import { describe, expect, it } from "vitest";
import type { Recommendation } from "@/types/recommendation";
import {
  isTranslated,
  previewList,
  sortRecommendations,
} from "./recommendations";

/** Builds a recommendation fixture. */
const make = (
  id: string,
  date: string,
  originalLanguage: Recommendation["originalLanguage"] = "fr",
): Recommendation => ({
  id,
  author: "Author",
  authorTitle: { fr: "Titre", en: "Title" },
  relation: { fr: "Relation", en: "Relation" },
  date,
  text: { fr: ["Texte"], en: ["Text"] },
  originalLanguage,
  linkedinUrl: "https://www.linkedin.com/in/author/",
});

describe("sortRecommendations", () => {
  it("sorts from most recent to oldest without mutating the input", () => {
    const input = [make("old", "2022-01-10"), make("new", "2024-05-02")];
    expect(sortRecommendations(input).map(({ id }) => id)).toEqual([
      "new",
      "old",
    ]);
    expect(input[0]?.id).toBe("old");
  });
});

describe("isTranslated", () => {
  it("is true only when the original language differs from the locale", () => {
    const recommendation = make("a", "2024-01-01", "en");
    expect(isTranslated(recommendation, "fr")).toBe(true);
    expect(isTranslated(recommendation, "en")).toBe(false);
  });
});

describe("previewList", () => {
  const items = ["a", "b", "c", "d", "e"];

  it("keeps the first items and counts the others", () => {
    expect(previewList(items, 4)).toEqual({
      shown: ["a", "b", "c", "d"],
      remaining: 1,
    });
  });

  it("reports nothing remaining when every item fits", () => {
    expect(previewList(items.slice(0, 3), 4)).toEqual({
      shown: ["a", "b", "c"],
      remaining: 0,
    });
  });

  it("treats a negative limit as zero", () => {
    expect(previewList(items, -1)).toEqual({ shown: [], remaining: 5 });
  });
});
