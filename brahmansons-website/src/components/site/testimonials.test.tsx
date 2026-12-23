import { render, screen, within } from "@testing-library/react";
import { Testimonials } from "./testimonials";

describe("Testimonials", () => {
  it("renders each quote with its attribution once for screen readers", () => {
    render(<Testimonials title="Client perspectives" testimonials={[
      { _id: "one", quote: "A thoughtful space.", name: "Asha Rao", company: "Northstar" },
      { _id: "two", quote: "Delivered with care.", name: "Dev Mehta" },
    ]} />);

    const visible = screen.getAllByRole("listitem").filter((item) => item.getAttribute("aria-hidden") !== "true");
    expect(visible).toHaveLength(2);
    expect(within(visible[0]).getByText("“A thoughtful space.”")).toBeInTheDocument();
    expect(within(visible[0]).getByText("Northstar")).toBeInTheDocument();
    expect(within(visible[1]).getByText("“Delivered with care.”")).toBeInTheDocument();
    expect(within(visible[1]).getByText("Dev Mehta")).toBeInTheDocument();
  });

  it("renders nothing without testimonials", () => {
    const { container } = render(<Testimonials title="Client perspectives" testimonials={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
