import { render, screen } from "@testing-library/react";
import { Testimonials } from "./testimonials";

describe("Testimonials", () => {
  it("renders each quote with its attribution", () => {
    render(<Testimonials title="Client perspectives" testimonials={[
      { _id: "one", quote: "A thoughtful space.", name: "Asha Rao", company: "Northstar" },
      { _id: "two", quote: "Delivered with care.", name: "Dev Mehta" },
    ]} />);

    expect(screen.getByText("“A thoughtful space.”")).toBeInTheDocument();
    expect(screen.getByText("— Asha Rao, Northstar")).toBeInTheDocument();
    expect(screen.getByText("“Delivered with care.”")).toBeInTheDocument();
    expect(screen.getByText("— Dev Mehta")).toBeInTheDocument();
  });
});
