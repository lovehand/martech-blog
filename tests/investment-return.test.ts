import assert from "node:assert/strict";
import test from "node:test";
import { calculateInvestmentReturn } from "../src/lib/investment-return.ts";
import { parseSignedHundredths } from "../src/lib/decimal.ts";

test("calculates incremental net return and ROI", () => {
  assert.deepEqual(calculateInvestmentReturn(250000, 100000), { netCents: 150000, roiPercent: 150 });
  assert.deepEqual(calculateInvestmentReturn(50000, 100000), { netCents: -50000, roiPercent: -50 });
});

test("allows losses greater than the investment", () => {
  assert.deepEqual(calculateInvestmentReturn(-50000, 100000), { netCents: -150000, roiPercent: -150 });
  assert.equal(parseSignedHundredths("-12.34", 100000), -1234);
});

test("rejects zero, malformed, and out-of-range inputs", () => {
  assert.throws(() => calculateInvestmentReturn(0, 0), /greater than zero/);
  assert.throws(() => calculateInvestmentReturn(NaN, 100), /benefit/);
  assert.throws(() => parseSignedHundredths("--1", 10000));
  assert.throws(() => parseSignedHundredths("-1.001", 10000));
});
