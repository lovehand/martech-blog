export type BudgetCategory = {
  name: string;
  basisPoints: number;
};

export function allocateBudget(totalCents: number, categories: BudgetCategory[]) {
  if (!Number.isSafeInteger(totalCents) || totalCents < 0 || totalCents > 10_000_000_000) {
    throw new RangeError("Enter a budget from $0 to $100,000,000.");
  }
  if (!categories.length || categories.some(({ name, basisPoints }) =>
    !name.trim() || !Number.isInteger(basisPoints) || basisPoints < 0 || basisPoints > 10_000
  )) {
    throw new RangeError("Name every category and enter shares between 0% and 100%.");
  }
  if (categories.reduce((sum, item) => sum + item.basisPoints, 0) !== 10_000) {
    throw new RangeError("Category shares must total exactly 100%.");
  }

  const rows = categories.map(({ name, basisPoints }, index) => {
    const numerator = totalCents * basisPoints;
    return {
      name: name.trim(),
      basisPoints,
      cents: Math.floor(numerator / 10_000),
      remainder: numerator % 10_000,
      index
    };
  });
  const remaining = totalCents - rows.reduce((sum, row) => sum + row.cents, 0);
  const ranked = [...rows].sort((a, b) => b.remainder - a.remainder || a.index - b.index);
  for (let i = 0; i < remaining; i++) {
    ranked[i].cents++;
  }
  return rows.map(({ name, basisPoints, cents }) => ({ name, basisPoints, cents }));
}
