import { describe, expect, it } from "vitest";
import {
  calculateAlternativeDiscount,
  calculateGrossAmount,
  calculateNetIllustration,
  clampDiscount,
  computeExampleIllustration,
  formatINR,
} from "@/lib/calculations";
import { FINANCIAL_EXAMPLES } from "@/data/examples";

describe("Financial calculations", () => {
  it("computes gross amounts for Examples A, B, and C", () => {
    expect(calculateGrossAmount(20, 5000)).toBe(100000);
    expect(calculateGrossAmount(25, 4000)).toBe(100000);
    expect(calculateGrossAmount(20, 10000)).toBe(200000);
  });

  it("computes net illustrations matching the approved blueprint figures", () => {
    const [exA, exB, exC] = FINANCIAL_EXAMPLES;

    expect(
      calculateNetIllustration(exA.grossAmount, exA.illustrativeDiscount)
    ).toBe(88000);
    expect(
      calculateNetIllustration(exB.grossAmount, exB.illustrativeDiscount)
    ).toBe(90000);
    expect(
      calculateNetIllustration(exC.grossAmount, exC.illustrativeDiscount)
    ).toBe(176000);
  });

  it("computes alternative discount as half of original illustrative discount", () => {
    expect(calculateAlternativeDiscount(12000)).toBe(6000);
    expect(calculateAlternativeDiscount(10000)).toBe(5000);
    expect(calculateAlternativeDiscount(24000)).toBe(12000);
  });

  it("clamps edited discounts safely between 0 and gross amount", () => {
    expect(clampDiscount(-500, 100000)).toBe(0);
    expect(clampDiscount(150000, 100000)).toBe(100000);
    expect(clampDiscount(15000, 100000)).toBe(15000);
  });

  it("computes full example illustration with edited discount and reset", () => {
    const base = {
      ticketCount: 20,
      monthlyContributionPerTicket: 5000,
      illustrativeDiscount: 12000,
    };

    const edited = computeExampleIllustration(base, 15000);
    expect(edited.grossAmount).toBe(100000);
    expect(edited.illustrativeDiscount).toBe(15000);
    expect(edited.netIllustration).toBe(85000);
    expect(edited.alternativeDiscount).toBe(6000);
    expect(edited.alternativeNetIllustration).toBe(94000);

    const reset = computeExampleIllustration(base);
    expect(reset.illustrativeDiscount).toBe(12000);
    expect(reset.netIllustration).toBe(88000);
  });

  it("formats numbers in Indian Rupee (INR) notation", () => {
    expect(formatINR(5000)).toBe("₹5,000");
    expect(formatINR(88000)).toBe("₹88,000");
    expect(formatINR(100000)).toBe("₹1,00,000");
    expect(formatINR(200000)).toBe("₹2,00,000");
  });
});
