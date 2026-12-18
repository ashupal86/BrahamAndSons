import { contactLinks } from "./contact-links";
import type { SiteSettings } from "./sanity/types";

const settings = {
  phone: "+91 89203 72862",
  whatsapp: "+918920372862",
  email: "hello@example.com",
  address: { street: "Block A", city: "Greater Noida", country: "India" },
} as SiteSettings;

it("builds protocol-safe direct contact links and an encoded directions URL", () => {
  const links = contactLinks(settings);
  expect(links.phone).toBe("tel:+918920372862");
  expect(links.email).toBe("mailto:hello@example.com");
  expect(links.whatsapp).toBe("https://wa.me/918920372862");
  expect(links.directions).toBe(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Block A, Greater Noida, India")}`);
});
