import type { Metadata } from 'next';
import { CartClient } from '@/components/cart/CartClient';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createMetadata({ title: 'Shopping Cart', description: 'Review your shopping cart.', path: '/cart', noIndex: true });

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Cart', href: '/cart' }]} />
      <h1 className="mb-8 text-2xl font-bold text-gray-900">Shopping Cart</h1>
      <CartClient />
    </div>
  );
}
