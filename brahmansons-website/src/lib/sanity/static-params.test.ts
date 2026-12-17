import { PLACEHOLDER_SLUG, slugParams } from "./static-params";

describe("slugParams", () => {
  it("maps published slugs to params", () => {
    expect(slugParams([{ slug: "noida-office" }, { slug: "gurgaon-villa" }])).toEqual([
      { slug: "noida-office" },
      { slug: "gurgaon-villa" },
    ]);
  });

  it("returns one placeholder when nothing is published", () => {
    expect(slugParams([])).toEqual([{ slug: PLACEHOLDER_SLUG }]);
  });
});
