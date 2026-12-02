import type { Config } from "@react-router/dev/config";
import { crosswords } from "./src/data/crosswords";

export default {
  appDirectory: "src",
  // Static site: every page below is rendered to HTML at build time.
  ssr: false,
  prerender: [
    "/",
    "/resume",
    "/projects",
    "/crosswords",
    ...crosswords.map((c) => `/crosswords/${c.id}`),
  ],
} satisfies Config;
