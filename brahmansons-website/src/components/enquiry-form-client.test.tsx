import { render, screen } from "@testing-library/react";
import { EnquiryFormClient } from "./enquiry-form-client";

jest.mock("@/app/actions/enquiry", () => ({ submitEnquiry: jest.fn() }));

it("skips the known type and shows a three question flow", () => {
  render(<EnquiryFormClient startedAt="started" whatsapp="918920372862" phone="+91 89203 72862" projectType="site-visit" />);
  expect(screen.getByText("Step 1 of 3")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Site visit only/ })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByText(/Site visit only · Change/)).toBeInTheDocument();
});

it("shows four questions when no type is known", () => {
  render(<EnquiryFormClient startedAt="started" whatsapp="918920372862" phone="+91 89203 72862" />);
  expect(screen.getByText("Step 1 of 4")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "What are you planning?" })).toBeInTheDocument();
});
