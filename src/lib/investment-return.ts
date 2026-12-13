export function calculateInvestmentReturn(benefitCents: number, costCents: number) {
  if (!Number.isSafeInteger(benefitCents) || Math.abs(benefitCents) > 10_000_000_000) {
    throw new RangeError("Enter an incremental benefit between -$100,000,000 and $100,000,000.");
  }
  if (!Number.isSafeInteger(costCents) || costCents <= 0 || costCents > 10_000_000_000) {
    throw new RangeError("Enter an investment cost greater than zero and up to $100,000,000.");
  }
  const netCents = benefitCents - costCents;
  return { netCents, roiPercent: netCents / costCents * 100 };
}
