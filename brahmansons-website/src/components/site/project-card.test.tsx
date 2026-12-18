import { render, screen } from "@testing-library/react";
import type { Project } from "@/lib/sanity/types";
import { ProjectCard } from "./project-card";

jest.mock("@/components/content-image", () => ({ ContentImage: ({ image }: { image: { alt: string } }) => <div role="img" aria-label={image.alt} /> }));

const project = {
  _id: "project-1", title: "Noida Office", slug: "noida-office", typology: "office", city: "Noida", country: "India", summary: "A considered workplace.",
  cover: { url: "/office.webp", width: 800, height: 1000, alt: "Office interior" },
} as Project;

describe("ProjectCard reveal variant", () => {
  it("renders the project title, image, and project link", () => {
    render(<ProjectCard project={project} variant="reveal" />);
    expect(screen.getByRole("link", { name: "Noida Office" })).toHaveAttribute("href", "/work/project/noida-office");
    expect(screen.getByRole("heading", { name: "Noida Office" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Office interior" })).toBeInTheDocument();
  });
});
