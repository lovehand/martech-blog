export type StackCostInputs = {
  toolCount: number;
  monthlyBaseCents: number;
  paidSeats: number;
  monthlySeatCents: number;
};

export function calculateStackCost(inputs: StackCostInputs) {
  const { toolCount, monthlyBaseCents, paidSeats, monthlySeatCents } = inputs;
  if (!Number.isInteger(toolCount) || toolCount < 1 || toolCount > 10_000 ||
      !Number.isInteger(paidSeats) || paidSeats < 0 || paidSeats > 10_000) {
    throw new RangeError("Enter 1 to 10,000 tools and 0 to 10,000 paid seat licenses.");
  }
  if (![monthlyBaseCents, monthlySeatCents].every((cost) =>
    Number.isInteger(cost) && cost >= 0 && cost <= 100_000_000
  )) {
    throw new RangeError("Enter nonnegative monthly costs up to $1,000,000.");
  }
  const baseCents = toolCount * monthlyBaseCents;
  const seatsCents = paidSeats * monthlySeatCents;
  const monthlyCents = baseCents + seatsCents;
  return {
    baseCents,
    seatsCents,
    monthlyCents,
    annualCents: monthlyCents * 12,
    perToolCents: monthlyCents / toolCount,
    perSeatCents: paidSeats === 0 ? null : monthlyCents / paidSeats
  };
}
