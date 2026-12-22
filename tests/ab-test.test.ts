import assert from "node:assert/strict";
import test from "node:test";
import { evaluateTwoSidedNormal, hasAdequateNormalCounts } from "../src/lib/ab-test.ts";

test("the normal approximation preserves a borderline non-significant result", () => {
  const result = evaluateTwoSidedNormal(1.9595917942265424, 1.959963984540054);
  assert.ok(Math.abs(result.pValue - 0.05004352124870513) < 0.00000015);
  assert.equal(result.significant, false);
});

test("two-sided probabilities are accurate for either direction and zero", () => {
  const critical = 1.959963984540054;
  for (const z of [-3.4109634006443392, 3.4109634006443392]) {
    const result = evaluateTwoSidedNormal(z, critical);
    assert.ok(Math.abs(result.pValue - 0.0006473378010144581) < 0.00000015);
    assert.equal(result.significant, true);
  }
  assert.deepEqual(evaluateTwoSidedNormal(0, critical), { pValue: 1, significant: false });
});

test("normal approximation requires sufficient conversions and non-conversions in both arms", () => {
  assert.equal(hasAdequateNormalCounts(100, 19, 100, 31), true);
  assert.equal(hasAdequateNormalCounts(100, 0, 100, 0), false);
  assert.equal(hasAdequateNormalCounts(100, 9, 100, 20), false);
  assert.equal(hasAdequateNormalCounts(100, 90, 100, 91), false);
});
