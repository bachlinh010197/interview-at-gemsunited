import { describe, it, expect } from 'vitest';
import { transformProduct } from '@/lib/shopify/transformers';

describe('transformProduct', () => {
  it('transforms raw product data correctly', () => {
    const raw = {
      id: 'gid://shopify/Product/1',
      handle: 'test-product',
      title: 'Test Product',
      description: 'A test product',
      descriptionHtml: '<p>A test product</p>',
      vendor: 'Test Vendor',
      productType: 'Test',
      tags: ['tag1', 'tag2'],
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
      seo: { title: 'Test SEO', description: 'Test SEO desc' },
      featuredImage: { url: 'https://example.com/img.jpg', altText: 'Test', width: 800, height: 800 },
      images: { nodes: [{ url: 'https://example.com/img.jpg', altText: 'Test', width: 800, height: 800 }] },
      variants: {
        nodes: [
          {
            id: 'gid://shopify/ProductVariant/1',
            title: 'Default',
            availableForSale: true,
            price: { amount: '29.99', currencyCode: 'USD' },
            compareAtPrice: null,
            selectedOptions: [{ name: 'Size', value: 'M' }],
          },
        ],
      },
    };

    const product = transformProduct(raw);
    expect(product.id).toBe('gid://shopify/Product/1');
    expect(product.handle).toBe('test-product');
    expect(product.images).toHaveLength(1);
    expect(product.variants).toHaveLength(1);
    expect(product.variants[0].price.amount).toBe('29.99');
  });

  it('handles missing optional fields', () => {
    const raw = {
      id: '1',
      handle: 'test',
      title: 'Test',
      description: '',
      descriptionHtml: '',
      vendor: '',
      productType: '',
      tags: [],
      createdAt: '',
      updatedAt: '',
      seo: null,
      featuredImage: null,
      images: { nodes: [] },
      variants: { nodes: [] },
    };

    const product = transformProduct(raw);
    expect(product.featuredImage).toBeNull();
    expect(product.images).toHaveLength(0);
    expect(product.variants).toHaveLength(0);
  });
});
