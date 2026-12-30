// Nominal annual percentage rate, evenly divided between payment periods.
// This estimate excludes fees, insurance, and lender-specific interest conventions.
export function calculateLoanRepayment(principal, annualRate, termYears, frequency = "monthly") {
  const periodsPerYear = { monthly: 12, fortnightly: 26, weekly: 52 }[frequency];
  if (!periodsPerYear || ![principal, annualRate, termYears].every(Number.isFinite) ||
      principal <= 0 || annualRate < 0 || termYears <= 0 || termYears > 40) {
    throw new RangeError("Please enter a positive loan amount, a non-negative annual rate and a term of up to 40 years.");
  }
  const numberOfPayments = Math.max(1, Math.round(termYears * periodsPerYear));
  const periodInterestRate = annualRate / 100 / periodsPerYear;
  const payment = periodInterestRate === 0
    ? principal / numberOfPayments
    : principal * periodInterestRate / -Math.expm1(-numberOfPayments * Math.log1p(periodInterestRate));
  const total = payment * numberOfPayments;
  if (!Number.isFinite(total) || !Number.isFinite(payment) || payment <= 0) {
    throw new RangeError("These inputs exceed the supported calculation range.");
  }
  const firstInterest = principal * periodInterestRate;
  const firstPrincipal = payment - firstInterest;
  return {
    payment, total, interestPaid: total - principal,
    firstInterest, firstPrincipal, remainingBalance: Math.max(0, principal - firstPrincipal),
    numberOfPayments,
  };
}
