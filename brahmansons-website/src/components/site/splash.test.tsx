import { fireEvent, render, screen } from "@testing-library/react";
import { Splash } from "./splash";

describe("Splash", () => {
  beforeEach(() => {
    document.documentElement.dataset.splash = "on";
  });

  afterEach(() => {
    delete document.documentElement.dataset.splash;
  });

  it("keeps its visual skip control out of the accessibility tree and dismisses on click", () => {
    const { container } = render(<Splash />);
    const overlay = container.querySelector(".splash")!;
    expect(overlay).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("button", { hidden: true, name: "Skip" })).toHaveAttribute("tabindex", "-1");
    fireEvent.click(overlay);
    expect(document.documentElement.dataset.splash).toBe("skip");
  });

  it("dismisses on Escape", () => {
    render(<Splash />);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(document.documentElement.dataset.splash).toBe("skip");
  });
});
