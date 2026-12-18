import { render, screen } from "@testing-library/react";
import { ProjectBrochure } from "./project-brochure";

describe("ProjectBrochure", () => {
  it("renders a PDF download only when a brochure URL exists", () => {
    const { rerender } = render(<ProjectBrochure />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();

    rerender(<ProjectBrochure brochure={{ url: "https://cdn.example.com/project.pdf", size: 1_500_000 }} />);
    expect(screen.getByRole("link", { name: "Download the project brochure (PDF) · 1.5 MB" })).toHaveAttribute("href", "https://cdn.example.com/project.pdf");
    expect(screen.getByRole("link")).toHaveAttribute("download");
  });
});
