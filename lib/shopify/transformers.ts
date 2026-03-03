import type { Product, Cart, CartLineItem, ProductVariant } from './types';

export function transformProduct(raw: Record<string, unknown>): Product {
  const r = raw as Record<string, any>;
  return {
    id: r.id,
    handle: r.handle,
    title: r.title,
    description: r.description,
    descriptionHtml: r.descriptionHtml,
    vendor: r.vendor,
    productType: r.productType,
    tags: r.tags || [],
    createdAt: r.createdAt,
    updatedAt: r.updatedAt,
    seo: r.seo || { title: null, description: null },
    featuredImage: r.featuredImage || null,
    images: r.images?.nodes || [],
    variants: (r.variants?.nodes || []).map(transformVariant),
  };
}

function transformVariant(raw: Record<string, any>): ProductVariant {
  return {
    id: raw.id,
    title: raw.title,
    availableForSale: raw.availableForSale,
    price: raw.price,
    compareAtPrice: raw.compareAtPrice || null,
    selectedOptions: raw.selectedOptions || [],
  };
}

export function transformCart(raw: Record<string, any>): Cart {
  return {
    id: raw.id,
    checkoutUrl: raw.checkoutUrl,
    totalQuantity: raw.totalQuantity,
    lines: (raw.lines?.nodes || []).map(transformCartLine),
    cost: {
      subtotalAmount: raw.cost?.subtotalAmount,
      totalAmount: raw.cost?.totalAmount,
      totalTaxAmount: raw.cost?.totalTaxAmount || null,
    },
  };
}

function transformCartLine(raw: Record<string, any>): CartLineItem {
  return {
    id: raw.id,
    quantity: raw.quantity,
    merchandise: {
      id: raw.merchandise.id,
      title: raw.merchandise.title,
      product: {
        handle: raw.merchandise.product.handle,
        title: raw.merchandise.product.title,
        featuredImage: raw.merchandise.product.featuredImage || null,
      },
      price: raw.merchandise.price,
      selectedOptions: raw.merchandise.selectedOptions || [],
    },
    cost: { totalAmount: raw.cost.totalAmount },
  };
}
