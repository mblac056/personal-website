import Home from "../pages/Home";
import { pageMeta } from "../lib/seo";

export const meta = () =>
  pageMeta({
    description:
      "Michael Black is a web developer, project manager and crossword constructor based in Fergus, Ontario, working across the agri-food sector.",
    path: "/",
  });

export default Home;
