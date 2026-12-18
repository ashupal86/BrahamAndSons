import { nextProject } from "./project-navigation";
import type { Project } from "./sanity/types";

const projects = [{ _id: "first" }, { _id: "middle" }, { _id: "last" }] as Project[];

it("wraps the next project from the last item to the first", () => {
  expect(nextProject(projects, "last")?._id).toBe("first");
  expect(nextProject(projects, "first")?._id).toBe("middle");
});

it("has no next project when there is only one project", () => {
  expect(nextProject([projects[0]], "first")).toBeUndefined();
});
