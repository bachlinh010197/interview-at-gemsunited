import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProductByHandle, getProducts } from '@/lib/shopify';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductDetails } from './ProductDetails';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { productJsonLd } from '@/lib/seo/jsonld';
import { createMetadata } from '@/lib/seo/metadata';

interface Props { params: Promise<{ handle: string }> }

export async function generateStaticParams() {
  const { products } = await getProducts({ first: 50 });
  return products.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProductByHandle(handle);
  if (!product) return {};
  return createMetadata({ title: product.seo.title || product.title, description: product.seo.description || product.description, path: `/products/${product.handle}`, image: product.featuredImage?.url });
}

export default async function ProductPage({ params }: Props) {
  const { handle } = await params;
  const product = await getProductByHandle(handle);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: product.title, href: `/products/${product.handle}` }]} />
      <JsonLd data={productJsonLd(product)} />
      <div className="grid gap-8 lg:grid-cols-2">
        <ProductGallery images={product.images} title={product.title} />
        <ProductDetails product={product} />
      </div>
      {product.descriptionHtml && (
        <section className="mt-16">
          <h2 className="text-lg font-medium text-gray-900">Description</h2>
          <div className="prose mt-4 max-w-none text-gray-600" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
        </section>
      )}
    </div>
  );
}
