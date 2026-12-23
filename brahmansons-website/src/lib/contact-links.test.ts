import { contactHref, contactLinks } from "./contact-links";
import type { SiteSettings } from "./sanity/types";

const settings = {
  phone: "+91 89203 72862",
  whatsapp: "+918920372862",
  whatsappMessage: "Hello, I'd like to discuss a project.",
  email: "hello@example.com",
  address: { street: "Block A", city: "Greater Noida", country: "India" },
} as SiteSettings;

it("builds protocol-safe direct contact links and an encoded directions URL", () => {
  const links = contactLinks(settings);
  expect(links.phone).toBe("tel:+918920372862");
  expect(links.email).toBe("mailto:hello@example.com");
  expect(links.whatsapp).toBe(`https://wa.me/918920372862?text=${encodeURIComponent("Hello, I'd like to discuss a project.")}`);
  expect(links.directions).toBe(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Block A, Greater Noida, India")}`);
});

describe("contactHref", () => {
  it("adds only supplied context before the enquiry anchor", () => {
    expect(contactHref({ type: "office", project: "oak-house", from: "/work/project/oak-house" })).toBe("/contact?type=office&project=oak-house&from=%2Fwork%2Fproject%2Foak-house#enquiry");
    expect(contactHref({ from: "/" })).toBe("/contact?from=%2F#enquiry");
    expect(contactHref()).toBe("/contact#enquiry");
  });
});
