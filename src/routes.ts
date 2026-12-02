import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("resume", "routes/resume.tsx"),
  route("projects", "routes/projects.tsx"),
  route("crosswords", "routes/crosswords.tsx", { id: "crosswords" }),
  route("crosswords/:puzzleId", "routes/crosswords.tsx", { id: "crossword" }),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
