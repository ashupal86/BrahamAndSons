import { render } from "@testing-library/react";
import {
  CommercialArchitecture,
  DesignBuild,
  DraftingTable,
  LuxuryInterior,
  ProjectConsultancy,
  SiteVisitPlan,
  StepBrief,
  StepBuild,
  StepConcept,
  StepDrawings,
  StepHandover,
  ValueCraft,
  ValueDedication,
  ValueInnovation,
  getServiceIllustration,
} from "./illustrations";

const illustrations = [
  CommercialArchitecture,
  LuxuryInterior,
  DesignBuild,
  ProjectConsultancy,
  StepBrief,
  StepConcept,
  StepDrawings,
  StepBuild,
  StepHandover,
  ValueInnovation,
  ValueDedication,
  ValueCraft,
  DraftingTable,
  SiteVisitPlan,
];

describe("architectural illustrations", () => {
  it.each(illustrations)("renders %p as an accessible decorative SVG with normalized paths", (Illustration) => {
    const { container } = render(<Illustration />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg?.querySelectorAll("path").length).toBeGreaterThan(0);
    svg?.querySelectorAll("path").forEach((path) => expect(path).toHaveAttribute("pathLength", "1"));
  });

  it("maps seed service slugs to drawings and leaves unknown services unillustrated", () => {
    expect(getServiceIllustration("commercial-architecture")).toBe(CommercialArchitecture);
    expect(getServiceIllustration("luxury-interior-design")).toBe(LuxuryInterior);
    expect(getServiceIllustration("design-and-build")).toBe(DesignBuild);
    expect(getServiceIllustration("project-consultancy")).toBe(ProjectConsultancy);
    expect(getServiceIllustration("future-service")).toBeNull();
  });
});
