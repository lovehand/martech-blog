import assert from "node:assert/strict";
import test from "node:test";
import { allocateBudget } from "../src/lib/marketing-budget.ts";
import { parseHundredths } from "../src/lib/decimal.ts";

test("allocates the draft's budget example", () => {
  const rows = allocateBudget(5_000_000, [
    { name: "Email", basisPoints: 4000 },
    { name: "Paid social", basisPoints: 2000 },
    { name: "Content", basisPoints: 2000 },
    { name: "Events", basisPoints: 1000 },
    { name: "Tools", basisPoints: 1000 }
  ]);
  assert.deepEqual(rows.map((row) => row.cents), [2_000_000, 1_000_000, 1_000_000, 500_000, 500_000]);
});

test("distributes fractional cents without changing the total", () => {
  const rows = allocateBudget(1, [
    { name: "A", basisPoints: 5000 },
    { name: "B", basisPoints: 5000 },
    { name: "Unused", basisPoints: 0 }
  ]);
  assert.deepEqual(rows.map((row) => row.cents), [1, 0, 0]);
  assert.deepEqual(allocateBudget(0, [{ name: "A", basisPoints: 10000 }]).map((row) => row.cents), [0]);
});

test("rejects incomplete or invalid allocations", () => {
  assert.throws(() => allocateBudget(100, [{ name: "A", basisPoints: 9999 }]), /100%/);
  assert.throws(() => allocateBudget(100, [{ name: " ", basisPoints: 10000 }]), /Name every/);
  assert.throws(() => allocateBudget(-1, [{ name: "A", basisPoints: 10000 }]), /budget/);
  assert.throws(() => allocateBudget(100, [{ name: "A", basisPoints: NaN }]), /shares/);
});

test("parses two-decimal inputs without accepting missing or malformed values", () => {
  assert.equal(parseHundredths("181.25", 100_000), 18125);
  assert.equal(parseHundredths("0", 100_000), 0);
  for (const value of ["", "-1", "1.001", "1e2", "1001"]) {
    assert.throws(() => parseHundredths(value, 100_000));
  }
});
