import { hasSiteLocation, projectPlace } from "./labels";

describe("projectPlace", () => {
  it("shows the city when the site is known", () => {
    expect(projectPlace({ city: "Noida", country: "India" })).toEqual({ label: "Location", value: "Noida, India" });
    expect(hasSiteLocation({ city: "Noida" })).toBe(true);
  });

  it("marks 3D concepts and never gives them a location", () => {
    expect(projectPlace({ city: "Noida", concept: true, brief: "Renders" })).toEqual({ label: "Status", value: "3D design concept" });
    expect(hasSiteLocation({ city: "Noida", concept: true })).toBe(false);
  });

  it("falls back to the brief, then to nothing, when the location is unknown", () => {
    expect(projectPlace({ brief: "Coworking interiors" })).toEqual({ label: "Brief", value: "Coworking interiors" });
    expect(projectPlace({})).toBeNull();
    expect(hasSiteLocation({})).toBe(false);
  });
});
