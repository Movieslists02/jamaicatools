import { describe, it, expect } from "vitest";
import { calculateLoanRepayment } from "../loanCalculator";

describe("Loan repayment estimates", () => {
  it("supports a zero-interest five-year loan", () => {
    const result = calculateLoanRepayment(500000, 0, 5);
    expect(result.payment).toBeCloseTo(8333.33, 2);
    expect(result.total).toBeCloseTo(500000);
    expect(result.interestPaid).toBeCloseTo(0);
  });
  it("computes the monthly amortization", () => {
    expect(calculateLoanRepayment(500000, 8, 5).payment).toBeCloseTo(10138.20, 1);
  });
  it.each(["fortnightly", "weekly"])("amortizes over the actual %s repayment periods", (frequency) => {
    const periods = frequency === "weekly" ? 52 : 26;
    const result = calculateLoanRepayment(500000, 8, 5, frequency);
    let balance = 500000;
    for (let i=0; i < result.numberOfPayments; i++) balance = balance * (1 + .08 / periods) - result.payment;
    expect(balance).toBeCloseTo(0, 5);
  });
  it("rejects invalid rates and terms", () => {
    expect(() => calculateLoanRepayment(500000, -1, 5)).toThrow();
    expect(() => calculateLoanRepayment(500000, 8, 41)).toThrow();
  });
});
