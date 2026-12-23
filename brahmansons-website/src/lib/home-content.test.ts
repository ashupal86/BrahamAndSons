import type { Project } from "@/lib/sanity/types";
import { getHomeProjectSections } from "./home-content";

const projects = Array.from({ length: 8 }, (_, index) => ({
  _id: `project-${index}`,
  title: `Project ${index}`,
  slug: `project-${index}`,
  typology: "office" as const,
  city: "Noida",
  summary: "Project summary",
  cover: { url: `/project-${index}.webp`, width: 1200, height: 800, alt: `Project ${index} cover` },
})) satisfies Project[];

describe("getHomeProjectSections", () => {
  it("shows the projects picked in the CMS, in their order, up to five", () => {
    const picks = ["project-4", "missing", "project-1", "project-0", "project-2", "project-3", "project-5"];
    expect(getHomeProjectSections(projects, picks).work.map((project) => project.slug)).toEqual(["project-4", "project-1", "project-0", "project-2", "project-3"]);
  });

  it("falls back to five projects with covers, built before concepts", () => {
    const concept = { ...projects[0], concept: true };
    const withoutCover = { ...projects[7], _id: "no-cover", cover: undefined };
    const sections = getHomeProjectSections([concept, ...projects.slice(1, 7), withoutCover]);
    expect(sections.work.map((project) => project._id)).toEqual(["project-1", "project-2", "project-3", "project-4", "project-5"]);
  });

  it("tells the story with three built projects whose photos differ", () => {
    const concept = { ...projects[0], concept: true };
    const duplicate = { ...projects[1], _id: "dup", cover: projects[2].cover };
    const sections = getHomeProjectSections([concept, projects[2], duplicate, projects[3], projects[4]]);
    expect(sections.story.map((project) => project._id)).toEqual(["project-2", "project-3", "project-4"]);
  });
});
