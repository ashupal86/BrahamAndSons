import { render, screen } from "@testing-library/react";
import type { Project, SiteSettings } from "@/lib/sanity/types";
import { Hero, ProofStats } from "./hero";
import { ClientMarquee } from "./client-marquee";
import { ScrollStory } from "./scroll-story";
import { CtaBand } from "./cta-band";
import { ProcessSteps } from "./process-steps";
import { EnquiryFormClient } from "@/components/enquiry-form-client";
import { Section } from "./section";
import { HOME_SECTION_TONES } from "@/lib/home-section-tones";

jest.mock("@/app/actions/enquiry", () => ({ submitEnquiry: jest.fn() }));

jest.mock("@/components/content-image", () => ({ ContentImage: ({ image, preload, fetchPriority }: { image: { alt: string }; preload?: boolean; fetchPriority?: string }) => <div role="img" aria-label={image.alt} data-preload={preload ? "true" : undefined} data-fetch-priority={fetchPriority}/> }));
jest.mock("./scroll-story-motion", () => ({ ScrollStoryMotion: ({ children }: { children: React.ReactNode }) => <>{children}</> }));

const settings = {
  name: "Braham & Sons", phone: "+91 89203 72862", whatsapp: "+91 89203 72862", email: "studio@example.com",
  address: { city: "Greater Noida", country: "India" }, stats: [
    { value: 120, unit: "+", label: "Projects delivered" }, { value: 134000, unit: "sq ft", label: "Designed" },
    { value: 15, unit: "", label: "Cities" }, { value: 98, unit: "%", label: "Satisfaction" },
  ],
} as SiteSettings;
const project = (id: string): Project => ({ _id: id, title: id, slug: id, typology: "office", city: "Noida", summary: "Summary", cover: { url: `/${id}.webp`, width: 800, height: 600, alt: `${id} photo` } });

describe("home sections", () => {
  it("provides the alternating home tone order and renders a tone wrapper", () => {
    expect(HOME_SECTION_TONES).toEqual(["dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "light"]);
    const { container } = render(<Section tone="dark"><h2>Dark section</h2></Section>);
    expect(container.querySelector("section")).toHaveClass("tone-dark");
    expect(container.querySelector("section > .container-page")).toBeInTheDocument();
  });

  it("renders the hero headline and both actions", () => {
    const heroProject = project("hero");
    render(<Hero settings={settings} slides={[{ image: heroProject.cover!, slug: heroProject.slug, title: heroProject.title, typology: heroProject.typology }]} names={["offices", "coworking spaces", "cafés & restaurants", "homes"]}/>);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("We design. We build. We deliver.");
    expect(screen.getByText("Interiors for offices, coworking spaces, cafés & restaurants and homes.")).toBeInTheDocument();
    expect(document.querySelector(".logo-skyline")).toHaveAttribute("fill", "none");
    expect(document.querySelectorAll(".logo-skyline path")).toHaveLength(12);
    expect(screen.getByRole("link", { name: "Get a free quote" })).toHaveAttribute("href", "/contact#enquiry");
    expect(screen.getByRole("link", { name: /or call \+91/ })).toHaveAttribute("href", "tel:+918920372862");
    expect(screen.getByRole("region", { name: "We design. We build. We deliver." }).querySelectorAll("button")).toHaveLength(0);
    expect(screen.getByRole("img", { name: "hero photo" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "hero photo" })).toHaveAttribute("data-preload", "true");
    expect(screen.getByRole("img", { name: "hero photo" })).toHaveAttribute("data-fetch-priority", "high");
  });

  it("formats the area proof stat as 1.34 lakh", () => {
    render(<ProofStats stats={settings.stats!}/>);
    expect(screen.getByText("1.34 lakh")).toBeInTheDocument();
    expect(screen.getByText("sq ft designed")).toBeInTheDocument();
  });

  it("exposes each client once to assistive technology", () => {
    render(<ClientMarquee clients={[{ name: "DLF" }, { name: "Tata" }]} />);
    for (const name of ["DLF", "Tata"]) {
      const labels = screen.getAllByText(name);
      expect(labels).toHaveLength(2);
      expect(labels.filter((label) => !label.closest("ul")?.hasAttribute("aria-hidden"))).toHaveLength(1);
    }
  });

  it("renders each story frame, project caption, counter, and navigable step", () => {
    render(<ScrollStory projects={[project("design"), project("build"), project("deliver")]}/>);
    expect(document.querySelectorAll("[data-story-frame]")).toHaveLength(3);
    expect(screen.getByText("01 / 03")).toBeInTheDocument();
    expect(screen.getByText("02 / 03")).toBeInTheDocument();
    expect(screen.getByText("03 / 03")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent)).toEqual(["Design.", "Build.", "Deliver."]);
    expect(screen.getByRole("link", { name: /^design office \/ Noida$/i })).toHaveAttribute("href", "/work/project/design");
    expect(screen.getByRole("link", { name: /^build office \/ Noida$/i })).toHaveAttribute("href", "/work/project/build");
    expect(screen.getByRole("link", { name: /^deliver office \/ Noida$/i })).toHaveAttribute("href", "/work/project/deliver");
    expect(screen.getByRole("navigation", { name: "Story steps" }).querySelectorAll("button")).toHaveLength(3);
    expect(screen.getByRole("button", { name: "Go to Design" })).toHaveAttribute("aria-current", "step");
    expect(screen.getByRole("button", { name: "Go to Build" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Go to Deliver" })).toBeInTheDocument();
    expect(screen.getByText("Every square foot is planned around workflow, natural light, and material longevity before a single wall is raised.")).toBeInTheDocument();
    expect(screen.getByText(/no third-party hand-offs/)).toBeInTheDocument();
    expect(screen.getByText(/ready for your team on day one/)).toBeInTheDocument();
  });

  it("renders the CTA band with one primary action and a quiet phone link", () => {
    render(<CtaBand title="Have a site and a deadline?" settings={settings}/>);
    expect(screen.getByRole("heading", { name: "Have a site and a deadline?" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Get a free quote" })).toHaveAttribute("href", "/contact?from=%2F#enquiry");
    expect(screen.getByRole("link", { name: settings.phone })).toHaveAttribute("href", "tel:+918920372862");
    expect(screen.getAllByRole("link")).toHaveLength(2);
  });

  it("renders all five process steps without client JavaScript", () => {
    render(<ProcessSteps/>);
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
    expect(screen.getByText("5. Handover")).toBeInTheDocument();
  });

  it("preselects site visit enquiries from the query value", () => {
    render(<EnquiryFormClient startedAt="started" whatsapp="918920372862" phone="+91 89203 72862" projectType="site-visit"/>);
    expect(screen.getByText("Step 1 of 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Site visit only/ })).toHaveAttribute("aria-pressed", "true");
  });
});
