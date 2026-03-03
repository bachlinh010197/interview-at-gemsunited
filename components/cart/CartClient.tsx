'use client';

import { useState, useEffect } from 'react';
import { CartLineItem } from './CartLineItem';
import { CartSummary } from './CartSummary';
import { Spinner } from '@/components/ui/Spinner';
import type { Cart } from '@/lib/shopify/types';

export function CartClient() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/cart/get').then((r) => r.json()).then((d) => setCart(d.cart)).finally(() => setIsLoading(false));
  }, []);

  async function updateQty(lineId: string, quantity: number) {
    const res = await fetch('/api/cart/lines/update', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lineId, quantity }) });
    if (res.ok) { const d = await res.json(); setCart(d.cart); }
  }

  async function removeLine(lineId: string) {
    const res = await fetch('/api/cart/lines/remove', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lineIds: [lineId] }) });
    if (res.ok) { const d = await res.json(); setCart(d.cart); }
  }

  if (isLoading) return <div className="flex justify-center py-16"><Spinner size="lg" /></div>;

  if (!cart || cart.lines.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-6xl">🛒</p>
        <h2 className="mt-4 text-lg font-medium text-gray-900">Your cart is empty</h2>
        <p className="mt-2 text-sm text-gray-500">Start shopping to add items to your cart.</p>
        <a href="/products" className="mt-6 inline-block rounded-lg bg-primary-600 px-6 py-3 text-sm font-medium text-white hover:bg-primary-700">Browse Products</a>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2 divide-y divide-gray-200">
        {cart.lines.map((line) => (
          <CartLineItem key={line.id} line={line} onUpdateQuantity={updateQty} onRemove={removeLine} />
        ))}
      </div>
      <CartSummary cart={cart} />
    </div>
  );
}
