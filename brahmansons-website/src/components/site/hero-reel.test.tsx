import { render, screen } from "@testing-library/react";
import type { HeroSlide } from "./hero";
import { HeroReel } from "./hero-reel";

jest.mock("@/components/content-image", () => ({
  ContentImage: ({ image, preload, fetchPriority }: { image: { alt: string }; preload?: boolean; fetchPriority?: string }) => <div role="img" aria-label={image.alt} data-preload={preload ? "true" : undefined} data-fetch-priority={fetchPriority} />,
}));
jest.mock("./hero-reel-motion", () => ({ HeroReelMotion: () => <div data-testid="reel-motion" /> }));

const slides: HeroSlide[] = ["first", "second", "third"].map((slug) => ({
  slug, title: `${slug} project`, typology: "office",
  image: { url: `/${slug}.webp`, width: 1200, height: 800, alt: `${slug} project photo` },
}));

it("renders a control-free reel and preloads only the first slide image", () => {
  render(<HeroReel slides={slides} />);
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
  expect(screen.queryByRole("link")).not.toBeInTheDocument();
  expect(screen.getAllByRole("img").filter((image) => image.hasAttribute("data-preload"))).toHaveLength(1);
  expect(screen.getByRole("img", { name: "first project photo" })).toHaveAttribute("data-fetch-priority", "high");
  // Inactive slides are aria-hidden, so include hidden elements when checking
  // their loading priority in the rendered DOM.
  expect(screen.getByRole("img", { name: "second project photo", hidden: true })).not.toHaveAttribute("data-fetch-priority");
});
