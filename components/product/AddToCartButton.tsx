'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';

export function AddToCartButton({ variantId, availableForSale }: { variantId: string; availableForSale: boolean }) {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleAdd() {
    setIsLoading(true);
    setMessage(null);
    try {
      const res = await fetch('/api/cart/lines/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ variantId, quantity: 1 }),
      });
      if (!res.ok) throw new Error();
      setMessage('Added to cart!');
      setTimeout(() => setMessage(null), 2000);
    } catch {
      setMessage('Error adding to cart');
    } finally {
      setIsLoading(false);
    }
  }

  if (!availableForSale) {
    return <Button variant="secondary" disabled size="lg" className="w-full">Sold Out</Button>;
  }

  return (
    <div>
      <Button onClick={handleAdd} disabled={isLoading} size="lg" className="w-full">
        {isLoading ? <><Spinner size="sm" className="mr-2" />Adding...</> : 'Add to Cart'}
      </Button>
      {message && <p className={`mt-2 text-center text-sm ${message.includes('Error') ? 'text-red-600' : 'text-green-600'}`} role="status">{message}</p>}
    </div>
  );
}
