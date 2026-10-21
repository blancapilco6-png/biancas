import { describe, expect, it } from "vitest";
import { campaign, pricingYears } from "@/lib/pricing";

describe("Published pricing", () => {
  it("applies to both 2026 and 2027", () => {
    expect(pricingYears).toEqual([2026, 2027]);
  });

  it("retains the supplied campaign price of 219 kr per hour", () => {
    expect(campaign.hourlyPrice).toBe(219);
  });

  it("includes deep cleaning in the supplied campaign", () => {
    expect(campaign.includesDeepCleaning).toBe(true);
  });
});