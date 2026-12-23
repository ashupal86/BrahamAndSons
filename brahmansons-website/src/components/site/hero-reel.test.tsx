import { render, screen } from "@testing-library/react";
import type { HeroSlide } from "./hero";
import { HeroReel } from "./hero-reel";

jest.mock("@/components/content-image", () => ({
  ContentImage: ({ image, preload, fetchPriority }: { image: { alt: string }; preload?: boolean; fetchPriority?: string }) => <div role="img" aria-label={image.alt} data-preload={preload ? "true" : undefined} data-fetch-priority={fetchPriority} />,
}));
jest.mock("./hero-reel-motion", () => ({ HeroReelMotion: () => <div data-testid="reel-controls" /> }));

const slides: HeroSlide[] = ["first", "second", "third"].map((slug) => ({
  slug, title: `${slug} project`, typology: "office",
  image: { url: `/${slug}.webp`, width: 1200, height: 800, alt: `${slug} project photo` },
}));

it("server renders every project link and preloads only the first slide image", () => {
  render(<HeroReel slides={slides} />);
  for (const slide of slides) expect(screen.getByRole("link", { name: `View ${slide.title}` })).toHaveAttribute("href", `/work/project/${slide.slug}`);
  expect(screen.getAllByRole("img").filter((image) => image.hasAttribute("data-preload"))).toHaveLength(1);
  expect(screen.getByRole("img", { name: "first project photo" })).toHaveAttribute("data-fetch-priority", "high");
  expect(screen.getByRole("img", { name: "second project photo" })).not.toHaveAttribute("data-fetch-priority");
});
