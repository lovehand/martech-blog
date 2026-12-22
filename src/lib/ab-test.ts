export function hasAdequateNormalCounts(
  controlVisitors: number,
  controlConversions: number,
  treatmentVisitors: number,
  treatmentConversions: number
): boolean {
  return controlConversions >= 10 && controlVisitors - controlConversions >= 10 &&
    treatmentConversions >= 10 && treatmentVisitors - treatmentConversions >= 10;
}

export function evaluateTwoSidedNormal(z: number, criticalZ: number): { pValue: number; significant: boolean } {
  const magnitude = Math.abs(z);
  if (magnitude === 0) return { pValue: 1, significant: false };

  const t = 1 / (1 + 0.2316419 * magnitude);
  const tail = Math.exp(-magnitude * magnitude / 2) / Math.sqrt(2 * Math.PI) *
    t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return { pValue: Math.min(1, 2 * tail), significant: magnitude > criticalZ };
}
