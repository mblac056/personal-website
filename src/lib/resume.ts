import { MONTHS, type ResumeItem, type ResumeItemType } from '../data/resume';

export interface ParsedDate {
  year: number;
  /** 0-11; a year-only date counts as January. */
  month: number;
}

/** Parses "2015" or "Feb 2015". Throws on anything else, so bad data fails loudly in tests and at build. */
export function parseResumeDate(value: string): ParsedDate {
  const match = /^(?:([A-Z][a-z]{2}) )?(\d{4})$/.exec(value);
  const month = match?.[1] ? MONTHS.indexOf(match[1] as (typeof MONTHS)[number]) : 0;
  if (!match || month === -1) {
    throw new Error(`Invalid resume date "${value}": expected "YYYY" or "Mon YYYY" (e.g. "Feb 2015").`);
  }
  return { year: Number(match[2]), month };
}

/** A number that orders dates chronologically. */
const dateKey = (value: string) => {
  const { year, month } = parseResumeDate(value);
  return year * 12 + month;
};

/** The date an entry sorts by: its end date, or its start date when it has none. */
const sortKey = (item: ResumeItem) => dateKey(item.endDate ?? item.startDate);

export function formatDateRange({ startDate, endDate }: Pick<ResumeItem, 'startDate' | 'endDate'>): string {
  if (!endDate) return `${startDate} - Present`;
  return startDate === endDate ? startDate : `${startDate} - ${endDate}`;
}

export interface ResumeFilters {
  /** Areas of focus to match. Empty means "only significant entries". */
  selectedAreas: string[];
  /** Inclusive [from, to] years. An entry shows if its years overlap the range. */
  yearRange: [number, number];
  /** Used as the end year of ongoing entries. */
  currentYear: number;
}

export function matchesFilters(item: ResumeItem, { selectedAreas, yearRange, currentYear }: ResumeFilters): boolean {
  const matchesArea =
    selectedAreas.length === 0
      ? item.significant === true
      : item.areaOfFocus.some((area) => selectedAreas.includes(area));
  if (!matchesArea) return false;

  const startYear = parseResumeDate(item.startDate).year;
  const endYear = item.endDate ? parseResumeDate(item.endDate).year : currentYear;
  return startYear <= yearRange[1] && endYear >= yearRange[0];
}

export interface ResumeEntry {
  item: ResumeItem;
  /** True when the organization has more than one entry shown, which renders them as a timeline. */
  isGrouped: boolean;
  isFirstInGroup: boolean;
  isLastInGroup: boolean;
}

/**
 * Picks the entries of one resume section and orders them for display:
 * entries are grouped by organization, newest first, and organizations are
 * ordered by their newest entry. Education is listed oldest first.
 */
export function selectResumeEntries(
  items: readonly ResumeItem[],
  type: ResumeItemType,
  filters: ResumeFilters,
): ResumeEntry[] {
  const groups = new Map<string, ResumeItem[]>();
  for (const item of items) {
    if (item.type !== type || !matchesFilters(item, filters)) continue;
    const group = groups.get(item.organization);
    if (group) group.push(item);
    else groups.set(item.organization, [item]);
  }

  const byNewest = (a: ResumeItem, b: ResumeItem) => sortKey(b) - sortKey(a);
  const sortedGroups = [...groups.values()]
    .map((group) => group.sort(byNewest))
    .sort((a, b) => byNewest(a[0], b[0]));
  if (type === 'Education') {
    sortedGroups.reverse().forEach((group) => group.reverse());
  }

  return sortedGroups.flatMap((group) =>
    group.map((item, index) => ({
      item,
      isGrouped: group.length > 1,
      isFirstInGroup: index === 0,
      isLastInGroup: index === group.length - 1,
    })),
  );
}
