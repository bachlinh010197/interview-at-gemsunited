import type { Product } from '@/lib/shopify/types';
import { env } from '@/lib/env';

export function productJsonLd(product: Product) {
  const firstVariant = product.variants[0];
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: product.images.map((img) => img.url),
    brand: { '@type': 'Brand', name: product.vendor },
    ...(firstVariant && {
      offers: {
        '@type': 'AggregateOffer',
        lowPrice: Math.min(...product.variants.map((v) => parseFloat(v.price.amount))).toFixed(2),
        highPrice: Math.max(...product.variants.map((v) => parseFloat(v.price.amount))).toFixed(2),
        priceCurrency: firstVariant.price.currencyCode,
        availability: product.variants.some((v) => v.availableForSale)
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
        url: `${env.site.url}/products/${product.handle}`,
      },
    }),
  };
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Gems United',
    url: env.site.url,
  };
}
