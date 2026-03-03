import type { Metadata } from 'next';
import { getProducts } from '@/lib/shopify';
import { ProductGrid } from '@/components/product/ProductGrid';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createMetadata({ title: 'Search', description: 'Search our product catalog.', path: '/search', noIndex: true });

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const params = await searchParams;
  const query = params.q || '';
  const { products } = query ? await getProducts({ query, first: 12 }) : { products: [] };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-4 text-2xl font-bold text-gray-900">Search</h1>
      <form className="mb-8">
        <input type="search" name="q" defaultValue={query} placeholder="Search products..." className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500" aria-label="Search products" />
      </form>
      {query ? (
        <>
          <p className="mb-6 text-sm text-gray-500">{products.length} result{products.length !== 1 ? 's' : ''} for &quot;{query}&quot;</p>
          <ProductGrid products={products} />
        </>
      ) : (
        <p className="text-center text-gray-500">Enter a search term to find products.</p>
      )}
    </div>
  );
}
