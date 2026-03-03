'use client';

import Image from 'next/image';
import Link from 'next/link';
import { formatMoney } from '@/lib/utils/money';
import type { CartLineItem as CartLineItemType } from '@/lib/shopify/types';

interface Props {
  line: CartLineItemType;
  onUpdateQuantity: (lineId: string, quantity: number) => void;
  onRemove: (lineId: string) => void;
}

export function CartLineItem({ line, onUpdateQuantity, onRemove }: Props) {
  return (
    <div className="flex gap-4 py-4">
      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
        {line.merchandise.product.featuredImage && (
          <Image src={line.merchandise.product.featuredImage.url} alt={line.merchandise.product.title} fill sizes="96px" className="object-cover" />
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <Link href={`/products/${line.merchandise.product.handle}`} className="text-sm font-medium text-gray-900 hover:text-primary-600">
            {line.merchandise.product.title}
          </Link>
          <p className="mt-1 text-xs text-gray-500">{line.merchandise.selectedOptions.map((o) => o.value).join(' / ')}</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={() => onUpdateQuantity(line.id, line.quantity - 1)} className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 hover:bg-gray-50" aria-label="Decrease quantity">−</button>
            <span className="w-8 text-center text-sm">{line.quantity}</span>
            <button onClick={() => onUpdateQuantity(line.id, line.quantity + 1)} className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 hover:bg-gray-50" aria-label="Increase quantity">+</button>
            <button onClick={() => onRemove(line.id)} className="ml-2 text-xs text-red-500 hover:text-red-700" aria-label="Remove item">Remove</button>
          </div>
          <p className="text-sm font-medium text-gray-900">{formatMoney(line.cost.totalAmount.amount, line.cost.totalAmount.currencyCode)}</p>
        </div>
      </div>
    </div>
  );
}
