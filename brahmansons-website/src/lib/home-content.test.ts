import type { Project } from "@/lib/sanity/types";
import { getHomeProjectSections } from "./home-content";

const projects = Array.from({ length: 8 }, (_, index) => ({
  _id: `project-${index}`,
  title: `Project ${index}`,
  slug: index === 4 ? "coworking-office-interior" : `project-${index}`,
  typology: "office" as const,
  city: "Noida",
  summary: "Project summary",
  cover: { url: `/project-${index}.webp`, width: 1200, height: 800, alt: `Project ${index} cover` },
})) satisfies Project[];

describe("getHomeProjectSections", () => {
  it("falls back to the first project when the configured hero slug is missing", () => {
    expect(getHomeProjectSections(projects, "nope").hero?._id).toBe(projects[0]._id);
  });

  it("keeps the hero project out of the story", () => {
    const sections = getHomeProjectSections(projects, "coworking-office-interior");
    const usedIds = [sections.hero, ...sections.story].map((project) => project?._id);
    expect(sections.hero?.slug).toBe("coworking-office-interior");
    expect(new Set(usedIds).size).toBe(usedIds.length);
  });

  it("lists every project with a cover in the work grid", () => {
    const withoutCover = { ...projects[7], _id: "no-cover", cover: undefined };
    const sections = getHomeProjectSections([...projects, withoutCover], "coworking-office-interior");
    expect(sections.work.map((project) => project._id)).toEqual(projects.map((project) => project._id));
  });

  it("does not repeat a photo between hero and story when projects share a cover", () => {
    const duplicate = { ...projects[7], cover: projects[0].cover };
    const sections = getHomeProjectSections([...projects, duplicate], "coworking-office-interior");
    const photos = [sections.hero, ...sections.story].map((project) => project?.cover?.url).filter(Boolean);
    expect(new Set(photos).size).toBe(photos.length);
  });

  it("builds a reel with the hero first, ordered featured projects and distinct covers", () => {
    const candidates = projects.map((project, index) => ({ ...project, featured: index === 2 || index === 6, ...(index === 6 ? { order: 1 } : {}) }));
    candidates[2] = { ...candidates[2], cover: candidates[4].cover };
    const reel = getHomeProjectSections(candidates, "coworking-office-interior").heroReel;
    expect(reel[0]?.slug).toBe("coworking-office-interior");
    expect(reel.map((project) => project.slug)).toContain("project-6");
    expect(reel).toHaveLength(2);
    expect(new Set(reel.map((project) => project.cover?.url)).size).toBe(reel.length);
  });
});
