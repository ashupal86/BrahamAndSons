import { act, fireEvent, render, screen } from "@testing-library/react";
import type { Project } from "@/lib/sanity/types";
import { WorkIndexMotion } from "./work-index-motion";

jest.mock("@/components/content-image", () => ({ ContentImage: ({ image }: { image: { alt: string } }) => <span role="img" aria-label={image.alt} /> }));
jest.mock("next/navigation", () => ({ useRouter: () => ({ push: jest.fn() }) }));

const project = (id: string, title: string): Project => ({
  _id: id, title, slug: id, typology: "office", city: "Noida", summary: "A project.",
  cover: { url: `/${id}.webp`, width: 800, height: 600, alt: `${title} cover` }, gallery: [], scope: "design",
});

describe("WorkIndexMotion", () => {
  let intersectionCallback: IntersectionObserverCallback;
  beforeAll(() => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: false, addEventListener: jest.fn(), removeEventListener: jest.fn() }) as typeof window.matchMedia;
    window.IntersectionObserver = jest.fn((callback: IntersectionObserverCallback) => {
      intersectionCallback = callback;
      return { observe: jest.fn(), unobserve: jest.fn(), disconnect: jest.fn(), root: null, rootMargin: "", thresholds: [0.9], takeRecords: jest.fn() } as unknown as IntersectionObserver;
    }) as unknown as typeof IntersectionObserver;
  });

  it("expands a card with its details and project link", () => {
    render(<WorkIndexMotion entries={[{ project: project("one", "Noida Office"), images: [project("one", "Noida Office").cover!] }]} />);
    const card = screen.getByRole("button", { name: "Expand Noida Office" });
    expect(card).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(card);
    expect(screen.getByRole("button", { name: "View Noida Office" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Noida Office")).toBeInTheDocument();
    expect(screen.getByText(/Offices/)).toHaveTextContent("Noida");
    expect(screen.getByRole("link", { name: /View project/ })).toHaveAttribute("href", "/work/project/one");
  });

  it("keeps only one card expanded and collapses on Escape", () => {
    const entries = ["one", "two"].map((id) => ({ project: project(id, id), images: [project(id, id).cover!] }));
    render(<WorkIndexMotion entries={entries} />);
    fireEvent.click(screen.getByRole("button", { name: "Expand one" }));
    fireEvent.click(screen.getByRole("button", { name: "Expand two" }));
    expect(screen.getByRole("button", { name: "View two" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Expand one" })).toHaveAttribute("aria-expanded", "false");
    expect(document.querySelectorAll(".work-index-details[aria-hidden=\"false\"]")).toHaveLength(1);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Expand two" })).toHaveAttribute("aria-expanded", "false");
  });

  it("expands the card reported fully in the centre by the track observer", () => {
    render(<WorkIndexMotion entries={["one", "two"].map((id) => ({ project: project(id, id), images: [project(id, id).cover!] }))} />);
    const cards = screen.getAllByRole("button");
    act(() => intersectionCallback([{ isIntersecting: true, intersectionRatio: 0.95, target: cards[1].parentElement!, boundingClientRect: { left: 100, width: 100 } } as unknown as IntersectionObserverEntry], {} as IntersectionObserver));
    expect(screen.getByRole("button", { name: "View two" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Expand one" })).toHaveAttribute("aria-expanded", "false");
  });
});
