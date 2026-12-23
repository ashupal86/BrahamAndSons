import { render, screen } from "@testing-library/react";
import { Values } from "./values";
import { seedContent } from "@/lib/sanity/seed";

describe("Values", () => {
  it("renders the studio values from settings", () => {
    render(<Values title={seedContent.siteSettings.sectionTitles.values} values={seedContent.siteSettings.values} />);
    expect(screen.getByRole("heading", { level: 2, name: "What we stand for" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
    expect(screen.getByRole("heading", { level: 3, name: "Innovation" })).toBeInTheDocument();
    expect(screen.getByText("We test layouts, light and materials in 3D before anything is built, so surprises happen on screen, not on site.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Dedication" })).toBeInTheDocument();
    expect(screen.getByText("One team owns your project from the first sketch to the last fixture, and stays reachable after handover.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Craft" })).toBeInTheDocument();
    expect(screen.getByText("Our joinery and finishing crews work to the drawing, millimetre by millimetre.")).toBeInTheDocument();
  });
});
