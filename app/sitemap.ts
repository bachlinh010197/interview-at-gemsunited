import type { MetadataRoute } from 'next';
import { getProducts } from '@/lib/shopify';
import { env } from '@/lib/env';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products } = await getProducts({ first: 50 });
  const base = env.site.url;

  return [
    { url: base, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${base}/products`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    ...products.map((p) => ({ url: `${base}/products/${p.handle}`, lastModified: new Date(p.updatedAt), changeFrequency: 'weekly' as const, priority: 0.8 })),
  ];
}
