import type { MetaArgs } from "react-router";
import Crosswords from "../pages/Crosswords";
import { crosswords } from "../data/crosswords";
import { pageMeta } from "../lib/seo";

const stripHtml = (html: string) => html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

export const meta = ({ params }: MetaArgs) => {
  const puzzle = params.puzzleId ? crosswords.find((c) => c.id === params.puzzleId) : undefined;
  if (puzzle) {
    return pageMeta({
      title: `${puzzle.title} – Crossword`,
      description: puzzle.description
        ? stripHtml(puzzle.description).slice(0, 160)
        : `Solve "${puzzle.title}", a crossword puzzle by Michael Black.`,
      path: `/crosswords/${puzzle.id}`,
    });
  }
  return pageMeta({
    title: "Crosswords",
    description: "A collection of crossword puzzles constructed by Michael Black, playable online.",
    path: "/crosswords",
  });
};

export default Crosswords;
