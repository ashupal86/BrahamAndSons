import { tagsForDocument } from "./revalidation";
describe("tagsForDocument", () => {
  it("maps settings and slugs to their cache tags", () => {
    expect(tagsForDocument({ _type: "siteSettings" })).toEqual(["settings"]);
    expect(tagsForDocument({ _type: "project", slug: { current: "oak-house" } })).toEqual(["project", "project:oak-house"]);
  });
  it("invalidates document type for slugless content", () => expect(tagsForDocument({ _type: "service" })).toEqual(["service"]));
  it("ignores unsupported types", () => expect(tagsForDocument({ _type: "draft" })).toEqual([]));
});
