import { upsertProject, validateProject } from "./import-projects-core.cjs";

const validProject = {
  title: "Studio", typology: "office", city: "Delhi", summary: "A bright studio.", year: 2025,
  cover: "cover.jpg", photos: [{ file: "cover.jpg", alt: "Bright studio reception with timber desk" }],
};

describe("project intake", () => {
  it("accepts a valid slug and photo manifest", () => {
    expect(validateProject(validProject, "studio-delhi", new Set(["cover.jpg", "project.json"]))).toEqual([]);
  });

  it("reports missing files, missing alt text and an invalid slug", () => {
    const errors = validateProject({ ...validProject, photos: [{ file: "../missing.jpg", alt: "" }] }, "Studio Delhi", new Set());
    expect(errors).toEqual(expect.arrayContaining([
      "folder name must be a lowercase slug using letters, numbers and hyphens",
      "photos[0].file must be a photo filename (jpg, jpeg, png or webp)",
      "photos[0].alt is required",
      "cover must match one of the photos[].file values",
    ]));
  });

  it("upserts the same slug in place while preserving its order", () => {
    const initial = { projects: [{ slug: "studio-delhi", title: "Old", order: 4 }, { slug: "another", order: 5 }] };
    const updated = upsertProject(initial, { slug: "studio-delhi", title: "Updated" });
    expect(updated.projects).toHaveLength(2);
    expect(updated.projects[0]).toEqual({ slug: "studio-delhi", title: "Updated", order: 4 });
    expect(upsertProject(initial, { slug: "new", title: "New" }).projects[2].order).toBe(6);
  });
});
