import { journalRobots } from "./journal-metadata";

describe("journalRobots", () => {
  it("keeps an empty journal out of search while allowing links to be followed", () => {
    expect(journalRobots(0)).toEqual({ index: false, follow: true });
  });

  it("uses the default indexing behavior once the journal has posts", () => {
    expect(journalRobots(1)).toBeUndefined();
  });
});
