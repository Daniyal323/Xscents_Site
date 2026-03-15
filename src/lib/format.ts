export function formatPrice(amount: number): string {
  return `Rs.${amount.toLocaleString("en-PK", { minimumFractionDigits: 2 })}`;
}

export function getSaveAmount(compareAt: number, price: number): number {
  return Math.max(0, compareAt - price);
}
