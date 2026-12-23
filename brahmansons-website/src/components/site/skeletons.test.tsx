import { render, screen } from "@testing-library/react";
import { ListPageSkeleton, ProjectGridSkeleton, ProjectPageSkeleton } from "./skeletons";

describe("skeletons", () => {
  it.each([
    [ProjectGridSkeleton, "Loading projects"],
    [ProjectPageSkeleton, "Loading project"],
    [ListPageSkeleton, "Loading"],
  ])("announces a loading status", (Component, label) => {
    render(<Component />);
    expect(screen.getByRole("status", { name: label })).toBeInTheDocument();
  });
});
