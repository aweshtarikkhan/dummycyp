const fmt = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  return fmt.format(amount);
}

export function formatLakh(amount: number): string {
  if (amount >= 100) return `₹${amount / 100} Cr`;
  return `₹${amount} L`;
}
