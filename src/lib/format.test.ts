import { describe, expect, it } from "vitest";
import { formatDateRange, formatMonthYear, parseIsoDate } from "./format";

describe("parseIsoDate", () => {
  it("accepts partial dates", () => {
    expect(parseIsoDate("2025-03").toISOString()).toBe(
      "2025-03-01T00:00:00.000Z",
    );
    expect(parseIsoDate("2025").toISOString()).toBe("2025-01-01T00:00:00.000Z");
  });

  it("rejects an invalid date", () => {
    expect(() => parseIsoDate("mars 2025")).toThrow(RangeError);
  });

  it.each(["2025-13", "2025-00", "2025-02-31", "2025-02-29"])(
    "rejects the impossible date %s",
    (iso) => {
      expect(() => parseIsoDate(iso)).toThrow(RangeError);
    },
  );

  it("accepts February 29 in a leap year", () => {
    expect(parseIsoDate("2024-02-29").toISOString()).toBe(
      "2024-02-29T00:00:00.000Z",
    );
  });
});

describe("formatMonthYear", () => {
  it("formats according to the locale", () => {
    expect(formatMonthYear("2025-03", "fr")).toBe("mars 2025");
    expect(formatMonthYear("2025-03", "en")).toBe("March 2025");
  });
});

describe("formatDateRange", () => {
  it("shows the ongoing label without an end date", () => {
    expect(formatDateRange("2025-03", undefined, "fr", "aujourd'hui")).toBe(
      "mars 2025 – aujourd'hui",
    );
  });

  it("shows a single date when start and end share a month", () => {
    expect(formatDateRange("2025-03-01", "2025-03-28", "en", "present")).toBe(
      "March 2025",
    );
  });

  it("shows start and end", () => {
    expect(formatDateRange("2024-09", "2025-04", "en", "present")).toBe(
      "September 2024 – April 2025",
    );
  });
});
