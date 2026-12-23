import { seedContent } from "@/lib/sanity/seed";
import { render, screen, within } from "@testing-library/react";
import JournalPage from "./page";
import { getFeaturedProjects, getPageSettings, getPosts, getSiteSettings } from "@/lib/sanity/fetch";
import type { Project } from "@/lib/sanity/types";

jest.mock("@/lib/sanity/fetch", () => ({
  getFeaturedProjects: jest.fn(),
  getPosts: jest.fn(),
  getSiteSettings: jest.fn(),
  getPageSettings: jest.fn(),
}));

const project = (slug: string): Project => ({
  _id: slug,
  title: `Project ${slug}`,
  slug,
  typology: "office",
  city: "Greater Noida",
  summary: "A completed project.",
});

describe("JournalPage empty state", () => {
  beforeEach(() => {
    jest.mocked(getPosts).mockResolvedValue([]);
    jest.mocked(getPageSettings).mockResolvedValue(seedContent.pages.find((page) => page.route === "journal"));
    jest.mocked(getFeaturedProjects).mockResolvedValue([project("first"), project("second"), project("third"), project("fourth")]);
    jest.mocked(getSiteSettings).mockResolvedValue({
      ...seedContent.siteSettings,
      name: "Braham & Sons",
      phone: "+91 89203 72862",
      whatsapp: "+91 89203 72862",
      email: "studio@example.com",
      address: { city: "Greater Noida", country: "India" },
    });
  });

  it("shows three featured projects and omits the newsletter form", async () => {
    render(await JournalPage());

    expect(screen.getByRole("heading", { name: "Stories are on the way" })).toBeInTheDocument();
    const main = screen.getByRole("main");
    expect(within(main).getByText("Meanwhile, see how our projects came together.")).toBeInTheDocument();
    for (const slug of ["first", "second", "third"]) {
      expect(within(main).getByRole("link", { name: `Project ${slug}` })).toHaveAttribute("href", `/work/project/${slug}`);
    }
    expect(within(main).queryByRole("link", { name: "Project fourth" })).not.toBeInTheDocument();
    expect(within(main).queryByRole("form")).not.toBeInTheDocument();
    expect(within(main).getByRole("link", { name: "See all projects" })).toHaveAttribute("href", "/work");
    expect(within(main).getByRole("heading", { name: "Have a site and a deadline?" })).toBeInTheDocument();
  });
});
