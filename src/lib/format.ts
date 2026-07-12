/** Format a number as GBP — whole pounds render without decimals, matching the mock. */
export const gbp = (n: number): string => "£" + (n % 1 ? n.toFixed(2) : String(n));
