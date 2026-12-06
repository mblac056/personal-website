import { describe, expect, it } from "vitest";
import { resumeItems, RESUME_ITEM_TYPES } from "./resume";
import { crosswords, CROSSWORD_TAGS } from "./crosswords";
import { projects } from "./projects";
import { parseResumeDate } from "../lib/resume";

const duplicates = <T>(values: T[]) => values.filter((v, i) => values.indexOf(v) !== i);

describe("resume data", () => {
  it("has unique ids (used as React keys and expand state)", () => {
    expect(duplicates(resumeItems.map((i) => i.id))).toEqual([]);
  });

  it("has parseable dates with start before end", () => {
    for (const item of resumeItems) {
      const start = parseResumeDate(item.startDate);
      if (item.endDate) {
        const end = parseResumeDate(item.endDate);
        expect(end.year * 12 + end.month, `item ${item.id} ends before it starts`).toBeGreaterThanOrEqual(
          start.year * 12 + start.month,
        );
      }
    }
  });

  it("uses known types and has at least one area of focus", () => {
    for (const item of resumeItems) {
      expect(RESUME_ITEM_TYPES, `item ${item.id}`).toContain(item.type);
      expect(item.areaOfFocus.length, `item ${item.id}`).toBeGreaterThan(0);
    }
  });
});

describe("crossword data", () => {
  it("has unique URL slugs and PuzzleMe ids", () => {
    expect(duplicates(crosswords.map((c) => c.id))).toEqual([]);
    expect(duplicates(crosswords.map((c) => c.puzzleId))).toEqual([]);
  });

  it("has URL-safe slugs", () => {
    for (const c of crosswords) expect(c.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("has real ISO dates", () => {
    for (const c of crosswords) {
      expect(c.date, c.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(c.date)), c.id).toBe(false);
    }
  });

  it("only uses known tags", () => {
    const known: string[] = CROSSWORD_TAGS.map((t) => t.name);
    for (const c of crosswords) for (const tag of c.tags) expect(known, c.id).toContain(tag);
  });
});

describe("project data", () => {
  it("has unique ids", () => {
    expect(duplicates(projects.map((p) => p.id))).toEqual([]);
  });
});
