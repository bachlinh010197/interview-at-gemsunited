import Link from 'next/link';
import Image from 'next/image';
import { Price } from './Price';
import type { Product } from '@/lib/shopify/types';

export function ProductCard({ product }: { product: Product }) {
  const firstVariant = product.variants[0];

  return (
    <Link href={`/products/${product.handle}`} className="group block overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        {product.featuredImage ? (
          <Image
            src={product.featuredImage.url}
            alt={product.featuredImage.altText || product.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-6xl text-gray-300">📦</div>
        )}
        {firstVariant && !firstVariant.availableForSale && (
          <span className="absolute right-2 top-2 rounded-full bg-gray-900 px-2 py-1 text-xs font-medium text-white">Sold Out</span>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-gray-500">{product.vendor}</p>
        <h3 className="mt-1 text-sm font-medium text-gray-900 group-hover:text-primary-600">{product.title}</h3>
        {firstVariant && <div className="mt-2"><Price price={firstVariant.price} compareAtPrice={firstVariant.compareAtPrice} /></div>}
      </div>
    </Link>
  );
}
