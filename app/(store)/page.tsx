import { getProducts } from '@/lib/shopify';
import { ProductGrid } from '@/components/product/ProductGrid';
import { JsonLd } from '@/components/seo/JsonLd';
import { organizationJsonLd } from '@/lib/seo/jsonld';

export default async function HomePage() {
  const { products } = await getProducts({ first: 8 });

  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">Gems United</h1>
          <p className="mt-4 text-lg text-gray-600">Discover our curated collection of premium products</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-2xl font-bold text-gray-900">Featured Products</h2>
        <ProductGrid products={products} />
      </section>
    </>
  );
}
