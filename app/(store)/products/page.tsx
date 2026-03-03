import type { Metadata } from 'next';
import { getProducts } from '@/lib/shopify';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createMetadata({
  title: 'All Products',
  description: 'Browse our complete collection of premium products.',
  path: '/products',
});

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ sort?: string; q?: string }> }) {
  const params = await searchParams;
  const { products } = await getProducts({ first: 12, sortKey: params.sort || 'BEST_SELLING', query: params.q });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }]} />
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">{params.q ? `Search: "${params.q}"` : 'All Products'}</h1>
      </div>
      <ProductGrid products={products} />
    </div>
  );
}
