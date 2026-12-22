export function parseHundredths(value: string, maximum: number): number {
  if (!/^\d+(?:\.\d{1,2})?$/.test(value)) {
    throw new RangeError("Enter a nonnegative number with at most two decimal places.");
  }

  const [whole, fraction = ""] = value.split(".");
  const result = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  if (!Number.isSafeInteger(result) || result > maximum) {
    throw new RangeError("An input is above the allowed maximum.");
  }
  return result;
}

export function parseSignedHundredths(value: string, maximum: number): number {
  if (value.startsWith("-")) {
    return -parseHundredths(value.slice(1), maximum);
  }
  return parseHundredths(value, maximum);
}
