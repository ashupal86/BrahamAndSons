import { formatNumber } from "./labels";

describe("formatNumber", () => {
  it("uses lakh notation for the home page area proof", () => {
    expect(formatNumber(134000, true)).toBe("1.34 lakh");
  });
});
