import { describe, expect, it } from "vitest";
import type { ResumeItem } from "../data/resume";
import { formatDateRange, matchesFilters, parseResumeDate, selectResumeEntries, type ResumeFilters } from "./resume";

let nextId = 1;
const item = (overrides: Partial<ResumeItem>): ResumeItem => ({
  id: nextId++,
  type: "Work Experience",
  areaOfFocus: ["Web Development"],
  startDate: "2010",
  title: "Role",
  organization: "Org",
  significant: true,
  ...overrides,
});

const ALL: ResumeFilters = { selectedAreas: [], yearRange: [2000, 2026], currentYear: 2026 };
const titles = (entries: { item: ResumeItem }[]) => entries.map((e) => e.item.title);

describe("parseResumeDate", () => {
  it("parses year-only and month-year dates", () => {
    expect(parseResumeDate("2015")).toEqual({ year: 2015, month: 0 });
    expect(parseResumeDate("Feb 2015")).toEqual({ year: 2015, month: 1 });
    expect(parseResumeDate("Dec 1999")).toEqual({ year: 1999, month: 11 });
  });

  it.each(["March 2015", "Feb, 2015", "2015-02", "Foo 2015", "", "15"])("rejects %j", (value) => {
    expect(() => parseResumeDate(value)).toThrow(/Invalid resume date/);
  });
});

describe("formatDateRange", () => {
  it("formats ongoing, single-date and ranged entries", () => {
    expect(formatDateRange({ startDate: "Feb 2025" })).toBe("Feb 2025 - Present");
    expect(formatDateRange({ startDate: "2019", endDate: "2019" })).toBe("2019");
    expect(formatDateRange({ startDate: "2010", endDate: "Jun 2014" })).toBe("2010 - Jun 2014");
  });
});

describe("matchesFilters", () => {
  it("shows only significant entries when no area is selected", () => {
    expect(matchesFilters(item({ significant: true }), ALL)).toBe(true);
    expect(matchesFilters(item({ significant: undefined }), ALL)).toBe(false);
  });

  it("matches any selected area, regardless of significance", () => {
    const filters = { ...ALL, selectedAreas: ["Barbershop", "Agriculture"] };
    expect(matchesFilters(item({ areaOfFocus: ["Agriculture"], significant: false }), filters)).toBe(true);
    expect(matchesFilters(item({ areaOfFocus: ["Leadership"] }), filters)).toBe(false);
  });

  it("keeps entries whose years overlap the range, treating ongoing ones as running to the current year", () => {
    const filters = { ...ALL, yearRange: [2015, 2018] as [number, number] };
    expect(matchesFilters(item({ startDate: "2010", endDate: "2015" }), filters)).toBe(true);
    expect(matchesFilters(item({ startDate: "2018" }), filters)).toBe(true);
    expect(matchesFilters(item({ startDate: "2010", endDate: "Dec 2014" }), filters)).toBe(false);
    expect(matchesFilters(item({ startDate: "2019" }), filters)).toBe(false);
  });
});

describe("selectResumeEntries", () => {
  it("only includes the requested type", () => {
    const items = [item({ title: "Job" }), item({ title: "Degree", type: "Education" })];
    expect(titles(selectResumeEntries(items, "Work Experience", ALL))).toEqual(["Job"]);
  });

  it("groups by organization, newest first, ordering groups by their newest entry", () => {
    const items = [
      item({ title: "A-old", organization: "A", startDate: "2005", endDate: "2008" }),
      item({ title: "B", organization: "B", startDate: "2012", endDate: "2015" }),
      item({ title: "A-new", organization: "A", startDate: "2009", endDate: "Mar 2020" }),
    ];
    const entries = selectResumeEntries(items, "Work Experience", ALL);
    expect(titles(entries)).toEqual(["A-new", "A-old", "B"]);
    expect(entries.map((e) => [e.isGrouped, e.isFirstInGroup, e.isLastInGroup])).toEqual([
      [true, true, false],
      [true, false, true],
      [false, true, true],
    ]);
  });

  it("orders by month within the same year", () => {
    const items = [
      item({ title: "Feb", organization: "X", endDate: "Feb 2015" }),
      item({ title: "Nov", organization: "Y", endDate: "Nov 2015" }),
    ];
    expect(titles(selectResumeEntries(items, "Work Experience", ALL))).toEqual(["Nov", "Feb"]);
  });

  it("lists Education oldest first", () => {
    const items = [
      item({ title: "Grad", type: "Education", organization: "U2", endDate: "2012" }),
      item({ title: "Undergrad", type: "Education", organization: "U1", endDate: "2008" }),
    ];
    expect(titles(selectResumeEntries(items, "Education", ALL))).toEqual(["Undergrad", "Grad"]);
  });
});
