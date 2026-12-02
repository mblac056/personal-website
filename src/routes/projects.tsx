import Projects from "../pages/Projects";
import { pageMeta } from "../lib/seo";

export const meta = () =>
  pageMeta({
    title: "Projects",
    description: "Websites, apps and tools built by Michael Black.",
    path: "/projects",
  });

export default Projects;
