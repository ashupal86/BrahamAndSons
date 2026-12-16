import { cn } from "@/lib/utils";

describe("cn", () => {
  it("combines classes and resolves Tailwind conflicts", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });
});
