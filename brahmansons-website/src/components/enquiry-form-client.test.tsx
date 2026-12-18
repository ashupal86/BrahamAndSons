import { render, screen } from "@testing-library/react";
import { EnquiryFormClient } from "./enquiry-form-client";

jest.mock("@/app/actions/enquiry", () => ({ submitEnquiry: jest.fn() }));

it("preselects a site visit when the contact query requests one", () => {
  render(<EnquiryFormClient startedAt="2026-12-18T00:00:00.000Z" whatsapp="918920372862" projectType="site-visit" />);
  expect(screen.getByLabelText("Project type")).toHaveValue("site-visit");
});
