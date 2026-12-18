import type { SiteSettings } from "@/lib/sanity/types";

export function contactLinks(settings: SiteSettings) {
  const address = [settings.address.street, settings.address.locality, settings.address.city, settings.address.region, settings.address.postalCode, settings.address.country].filter(Boolean).join(", ");
  return {
    address,
    phone: `tel:${settings.phone.replace(/[^+\d]/g, "")}`,
    email: `mailto:${settings.email}`,
    whatsapp: `https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`,
    directions: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  };
}
