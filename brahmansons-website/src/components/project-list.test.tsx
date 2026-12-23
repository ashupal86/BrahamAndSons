import { render, screen } from "@testing-library/react";
import { ProjectList } from "./project-list";
import { getProjectsByTypology } from "@/lib/sanity/fetch";
import type { Project } from "@/lib/sanity/types";

jest.mock("@/lib/sanity/fetch", () => ({ getProjectsByTypology: jest.fn() }));
jest.mock("./site/project-card", () => ({ ProjectCard: ({ project }: { project: { title: string } }) => <article>{project.title}</article> }));

const projects: Project[] = [
  { _id: "office-1", title: "Office project", slug: "office-project", typology: "office", city: "Noida", summary: "Office" },
  { _id: "home-1", title: "Home project", slug: "home-project", typology: "home", city: "Noida", summary: "Home" },
];

describe("ProjectList", () => {
  beforeEach(() => {
    jest.mocked(getProjectsByTypology).mockImplementation(async (typology) => typology ? projects.filter((project) => project.typology === typology) : projects);
  });

  it("provides crawlable typology links and marks the active route", async () => {
    render(await ProjectList({ typology: "office" }));

    expect(screen.getByRole("link", { name: "Offices" })).toHaveAttribute("href", "/work/office");
    expect(screen.getByRole("link", { name: "Offices" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "All" })).toHaveAttribute("href", "/work");
    expect(screen.getByRole("link", { name: "Residential" })).toHaveAttribute("href", "/work/home");
    expect(screen.getByText("Office project")).toBeInTheDocument();
    expect(screen.queryByText("Home project")).not.toBeInTheDocument();
  });
});
