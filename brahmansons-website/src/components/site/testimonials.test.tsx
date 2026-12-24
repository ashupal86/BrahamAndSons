import { fireEvent, render, screen } from "@testing-library/react";
import { Testimonials } from "./testimonials";

const items = [
  { _id: "one", quote: "A thoughtful space.", name: "Asha Rao", role: "Founder", company: "Northstar", project: { title: "Northstar Office", slug: "northstar", cover: { url: "https://cdn.sanity.io/images/o88u8n5h/production/a.jpg", alt: "Office", width: 800, height: 600 } } },
  { _id: "two", quote: "Delivered with care.", name: "Dev Mehta" },
];

describe("Testimonials", () => {
  it("shows one quote at a time with its attribution and related project", () => {
    render(<Testimonials title="Client perspectives" testimonials={items} />);
    const quote = () => document.querySelector("blockquote")!.textContent!.replace(/\s+/g, " ");
    expect(quote()).toContain("A thoughtful space.");
    expect(screen.getByText("Asha Rao")).toBeInTheDocument();
    expect(screen.getByText("Founder, Northstar")).toBeInTheDocument();
    expect(screen.getByText("Northstar Office")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next testimonial" }));
    expect(quote()).toContain("Delivered with care.");
    expect(screen.getByText("Dev Mehta")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Previous testimonial" }));
    expect(quote()).toContain("A thoughtful space.");
  });

  it("hides the arrows when there is only one testimonial", () => {
    render(<Testimonials title="Client perspectives" testimonials={[items[1]]} />);
    expect(screen.queryByRole("button", { name: /testimonial/ })).not.toBeInTheDocument();
  });

  it("renders nothing without testimonials", () => {
    const { container } = render(<Testimonials title="Client perspectives" testimonials={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
