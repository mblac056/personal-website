import ResumePage from "../pages/Resume";
import { pageMeta } from "../lib/seo";

export const meta = () =>
  pageMeta({
    title: "Resume",
    description:
      "Michael Black's resume: web development, project management, agri-food, board governance and barbershop experience.",
    path: "/resume",
  });

export default ResumePage;
