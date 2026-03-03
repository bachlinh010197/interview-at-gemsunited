'use client';

import { useState, useEffect } from 'react';
import { VariantSelector } from '@/components/product/VariantSelector';
import { AddToCartButton } from '@/components/product/AddToCartButton';
import { Price } from '@/components/product/Price';
import type { Product } from '@/lib/shopify/types';
import { trackEcommerceEvent, productToItem } from '@/lib/analytics/ecommerce';

export function ProductDetails({ product }: { product: Product }) {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id || '');
  const selectedVariant = product.variants.find((v) => v.id === selectedVariantId);

  useEffect(() => {
    trackEcommerceEvent({
      event: 'view_item',
      currency: selectedVariant?.price.currencyCode || 'USD',
      value: selectedVariant ? parseFloat(selectedVariant.price.amount) : 0,
      items: [productToItem(product, selectedVariant)],
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-gray-500">{product.vendor}</p>
        <h1 className="mt-1 text-3xl font-bold text-gray-900">{product.title}</h1>
      </div>
      {selectedVariant && <Price price={selectedVariant.price} compareAtPrice={selectedVariant.compareAtPrice} className="text-xl" />}
      {product.variants.length > 1 && (
        <VariantSelector variants={product.variants} selectedVariantId={selectedVariantId} onVariantChange={setSelectedVariantId} />
      )}
      <AddToCartButton variantId={selectedVariantId} availableForSale={selectedVariant?.availableForSale ?? false} />
      <p className="text-sm text-gray-600">{product.description}</p>
      {product.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {product.tags.map((tag) => <span key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">{tag}</span>)}
        </div>
      )}
    </div>
  );
}
