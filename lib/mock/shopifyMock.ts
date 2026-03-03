import type { Product, Cart, ProductConnection } from '@/lib/shopify/types';
import { transformProduct } from '@/lib/shopify/transformers';
import productsData from './data/products.json';

let mockCart: Cart = {
  id: 'mock-cart-1',
  checkoutUrl: '/checkout',
  totalQuantity: 0,
  lines: [],
  cost: {
    subtotalAmount: { amount: '0.00', currencyCode: 'USD' },
    totalAmount: { amount: '0.00', currencyCode: 'USD' },
    totalTaxAmount: null,
  },
};

export async function mockGetProducts(options?: {
  first?: number;
  query?: string;
}): Promise<ProductConnection> {
  let products = productsData.map((p) => transformProduct(p as Record<string, unknown>));

  if (options?.query) {
    const q = options.query.toLowerCase();
    products = products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  return {
    products: products.slice(0, options?.first || 12),
    pageInfo: { hasNextPage: false, hasPreviousPage: false, startCursor: null, endCursor: null },
  };
}

export async function mockGetProductByHandle(handle: string): Promise<Product | null> {
  const raw = productsData.find((p) => p.handle === handle);
  if (!raw) return null;
  return transformProduct(raw as Record<string, unknown>);
}

export async function mockCreateCart(): Promise<Cart> {
  mockCart = {
    id: `mock-cart-${Date.now()}`,
    checkoutUrl: '/checkout',
    totalQuantity: 0,
    lines: [],
    cost: {
      subtotalAmount: { amount: '0.00', currencyCode: 'USD' },
      totalAmount: { amount: '0.00', currencyCode: 'USD' },
      totalTaxAmount: null,
    },
  };
  return mockCart;
}

export async function mockGetCart(): Promise<Cart> {
  return mockCart;
}

export async function mockAddToCart(variantId: string, quantity: number = 1): Promise<Cart> {
  const allProducts = productsData.map((p) => transformProduct(p as Record<string, unknown>));

  for (const product of allProducts) {
    const variant = product.variants.find((v) => v.id === variantId);
    if (!variant) continue;

    const existing = mockCart.lines.find((l) => l.merchandise.id === variantId);
    if (existing) {
      existing.quantity += quantity;
      existing.cost.totalAmount.amount = (parseFloat(variant.price.amount) * existing.quantity).toFixed(2);
    } else {
      mockCart.lines.push({
        id: `line-${Date.now()}`,
        quantity,
        merchandise: {
          id: variant.id,
          title: variant.title,
          product: { handle: product.handle, title: product.title, featuredImage: product.featuredImage },
          price: variant.price,
          selectedOptions: variant.selectedOptions,
        },
        cost: { totalAmount: { amount: (parseFloat(variant.price.amount) * quantity).toFixed(2), currencyCode: variant.price.currencyCode } },
      });
    }
    break;
  }

  recalculateCart();
  return mockCart;
}

export async function mockUpdateCartLine(lineId: string, quantity: number): Promise<Cart> {
  const line = mockCart.lines.find((l) => l.id === lineId);
  if (line) {
    if (quantity <= 0) {
      mockCart.lines = mockCart.lines.filter((l) => l.id !== lineId);
    } else {
      line.quantity = quantity;
      line.cost.totalAmount.amount = (parseFloat(line.merchandise.price.amount) * quantity).toFixed(2);
    }
  }
  recalculateCart();
  return mockCart;
}

export async function mockRemoveFromCart(lineIds: string[]): Promise<Cart> {
  mockCart.lines = mockCart.lines.filter((l) => !lineIds.includes(l.id));
  recalculateCart();
  return mockCart;
}

function recalculateCart() {
  mockCart.totalQuantity = mockCart.lines.reduce((sum, l) => sum + l.quantity, 0);
  const total = mockCart.lines.reduce((sum, l) => sum + parseFloat(l.cost.totalAmount.amount), 0);
  mockCart.cost.subtotalAmount.amount = total.toFixed(2);
  mockCart.cost.totalAmount.amount = total.toFixed(2);
}
