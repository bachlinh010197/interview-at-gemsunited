import { formatMoney, calculateDiscount } from '@/lib/utils/money';
import type { Money } from '@/lib/shopify/types';

interface PriceProps {
  price: Money;
  compareAtPrice?: Money | null;
  className?: string;
}

export function Price({ price, compareAtPrice, className = '' }: PriceProps) {
  const discount = calculateDiscount(price.amount, compareAtPrice?.amount ?? null);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="font-semibold text-gray-900">{formatMoney(price.amount, price.currencyCode)}</span>
      {compareAtPrice && discount && (
        <>
          <span className="text-sm text-gray-500 line-through">{formatMoney(compareAtPrice.amount, compareAtPrice.currencyCode)}</span>
          <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">-{discount}%</span>
        </>
      )}
    </div>
  );
}
