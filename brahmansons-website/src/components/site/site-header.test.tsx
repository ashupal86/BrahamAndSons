import { render, screen } from "@testing-library/react";
import { SiteHeader } from "./site-header";
import { seedContent } from "@/lib/sanity/seed";

jest.mock("./mobile-menu", () => ({ MobileMenu: () => null }));

describe("SiteHeader", () => {
  it("links the quote action to the enquiry and provides a phone link", () => {
    render(<SiteHeader settings={{ ...seedContent.siteSettings, phone: "+91 89203 72862" }}/>);
    expect(screen.getAllByRole("link", { name: /Get (a free )?quote/ })[0]).toHaveAttribute("href", "/contact?from=%2F#enquiry");
    expect(screen.getAllByRole("link", { name: "+91 89203 72862" })[0]).toHaveAttribute("href", "tel:+918920372862");
  });
});
