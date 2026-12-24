import { fireEvent, render, screen } from "@testing-library/react";
import { Testimonials } from "./testimonials";

const items = [
  { _id: "one", quote: "A thoughtful space.", name: "Asha Rao", role: "Founder", company: "Northstar", project: { title: "Northstar Office", slug: "northstar", cover: { url: "https://cdn.sanity.io/images/o88u8n5h/production/a.jpg", alt: "Office", width: 800, height: 600 } } },
  { _id: "two", quote: "Delivered with care.", name: "Dev Mehta" },
];

describe("Testimonials", () => {
  beforeAll(() => {
    Element.prototype.scrollIntoView = jest.fn();
    window.matchMedia = jest.fn().mockReturnValue({ matches: false }) as unknown as typeof window.matchMedia;
  });

  it("shows every card with its quote, attribution and related project", () => {
    render(<Testimonials title="Client perspectives" testimonials={items} />);
    expect(screen.getByRole("heading", { level: 2, name: "Client perspectives" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("“A thoughtful space.”")).toBeInTheDocument();
    expect(screen.getByText("“Delivered with care.”")).toBeInTheDocument();
    expect(screen.getByText("Founder, Northstar")).toBeInTheDocument();
    expect(screen.getByText("Northstar Office")).toBeInTheDocument();
  });

  it("moves the active card with the arrows, wrapping round", () => {
    render(<Testimonials title="Client perspectives" testimonials={items} />);
    const cards = screen.getAllByRole("listitem");
    expect(cards[0]).toHaveAttribute("aria-current", "true");
    fireEvent.click(screen.getByRole("button", { name: "Next testimonial" }));
    expect(cards[1]).toHaveAttribute("aria-current", "true");
    fireEvent.click(screen.getByRole("button", { name: "Next testimonial" }));
    expect(cards[0]).toHaveAttribute("aria-current", "true");
    fireEvent.click(screen.getByRole("button", { name: "Previous testimonial" }));
    expect(cards[1]).toHaveAttribute("aria-current", "true");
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
