export function formatMoney(amount: string, currencyCode: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(parseFloat(amount));
}

export function calculateDiscount(price: string, compareAtPrice: string | null): number | null {
  if (!compareAtPrice) return null;
  const p = parseFloat(price);
  const cp = parseFloat(compareAtPrice);
  if (cp <= p) return null;
  return Math.round(((cp - p) / cp) * 100);
}
