import { describe, expect, it } from "vitest";
import { estimateSavings, OWNERSHIP_YEARS, UPFRONT_COST } from "./savings";

describe("ARENA savings promise", () => {
  it("estimates a system lease payment 29% below a KES 20,000 KPLC bill", () => {
    expect(estimateSavings(20000)).toEqual({ monthly: 5800, yearly: 69600, monthlyLeasePayment: 14200 });
  });

  it("charges nothing upfront", () => {
    expect(UPFRONT_COST).toBe(0);
  });

  it("hands over the system after at most 9 years", () => {
    expect(OWNERSHIP_YEARS).toBe(9);
  });

  it("treats an empty or negative bill as zero savings", () => {
    expect(estimateSavings(-500).monthly).toBe(0);
  });
});
