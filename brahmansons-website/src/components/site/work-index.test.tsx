import { render, screen } from "@testing-library/react";
import type { Picture, Project } from "@/lib/sanity/types";
import { getWorkIndexImages, WorkIndex } from "./work-index";

jest.mock("./work-index-motion", () => ({ WorkIndexMotion: ({ entries }: { entries: { project: Project; images: Picture[] }[] }) => <div>
  {entries.map(({ project, images }) => <div key={project._id}>
    <a href={`/work/project/${project.slug}`}>{project.title}</a>
    <div role="img" aria-label={project.cover?.alt} data-testid="work-frame" />
    <span>{images.length > 1 ? `+${images.length - 1} photos` : "View project"}</span>
  </div>)}
</div> }));

const cover: Picture = { url: "/cover.webp", width: 800, height: 1000, alt: "Office reception" };
const gallery: Picture = { url: "/gallery.webp", width: 800, height: 1000, alt: "Office meeting room" };
const first = { _id: "one", title: "Noida Office", slug: "noida-office", typology: "office", city: "Noida", summary: "Office.", cover, gallery: [cover, gallery] } as Project;
const second = { ...first, _id: "two", title: "Delhi Home", slug: "delhi-home", typology: "home", city: "Delhi", cover: { ...cover, url: "/home.webp", alt: "Living room" }, gallery: [] } as Project;

describe("work index", () => {
  it("deduplicates the cover and gallery by URL", () => {
    expect(getWorkIndexImages(first)).toEqual([cover, gallery]);
  });

  it("renders one cover frame per project and reports additional photos", () => {
    render(<WorkIndex projects={[first, second]} />);
    expect(screen.getByRole("link", { name: "Noida Office" })).toHaveAttribute("href", "/work/project/noida-office");
    expect(screen.getByRole("link", { name: "Delhi Home" })).toHaveAttribute("href", "/work/project/delhi-home");
    expect(screen.getAllByTestId("work-frame")).toHaveLength(2);
    expect(screen.getAllByRole("img").map((image) => image.getAttribute("aria-label"))).toEqual(["Office reception", "Living room"]);
    expect(screen.getByText("+1 photos")).toBeInTheDocument();
  });
});
