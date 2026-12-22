import assert from "node:assert/strict";
import test from "node:test";
import { calculateStackCost } from "../src/lib/stack-cost.ts";

test("calculates separate base and paid seat costs", () => {
  const result = calculateStackCost({ toolCount: 8, monthlyBaseCents: 18125, paidSeats: 12, monthlySeatCents: 5000 });
  assert.equal(result.baseCents, 145000);
  assert.equal(result.seatsCents, 60000);
  assert.equal(result.monthlyCents, 205000);
  assert.equal(result.annualCents, 2460000);
});

test("handles zero paid seats and free tools", () => {
  const result = calculateStackCost({ toolCount: 2, monthlyBaseCents: 0, paidSeats: 0, monthlySeatCents: 0 });
  assert.equal(result.monthlyCents, 0);
  assert.equal(result.perSeatCents, null);
});

test("rejects invalid counts and costs", () => {
  const valid = { toolCount: 1, monthlyBaseCents: 100, paidSeats: 0, monthlySeatCents: 0 };
  assert.throws(() => calculateStackCost({ ...valid, toolCount: 0 }), /tools/);
  assert.throws(() => calculateStackCost({ ...valid, paidSeats: 1.5 }), /seat licenses/);
  assert.throws(() => calculateStackCost({ ...valid, monthlyBaseCents: -1 }), /costs/);
  assert.throws(() => calculateStackCost({ ...valid, monthlySeatCents: NaN }), /costs/);
});
