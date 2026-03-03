import { env } from '@/lib/env';
import { storefrontFetch } from './storefrontClient';
import { transformProduct, transformCart } from './transformers';
import { GET_PRODUCTS_QUERY, type GetProductsData, type GetProductsVars } from './queries/products';
import { GET_PRODUCT_BY_HANDLE_QUERY, type GetProductByHandleData, type GetProductByHandleVars } from './queries/productByHandle';
import { CREATE_CART_MUTATION, GET_CART_QUERY, ADD_TO_CART_MUTATION, UPDATE_CART_MUTATION, REMOVE_FROM_CART_MUTATION } from './queries/cart';
import type { Product, Cart, ProductConnection } from './types';
import { mockGetProducts, mockGetProductByHandle, mockCreateCart, mockGetCart, mockAddToCart, mockUpdateCartLine, mockRemoveFromCart } from '@/lib/mock/shopifyMock';

export async function getProducts(options?: {
  first?: number;
  after?: string;
  sortKey?: string;
  reverse?: boolean;
  query?: string;
}): Promise<ProductConnection> {
  if (env.isMockMode) return mockGetProducts(options);

  const data = await storefrontFetch<GetProductsData, GetProductsVars>(
    GET_PRODUCTS_QUERY,
    { first: options?.first || 12, after: options?.after, sortKey: options?.sortKey, reverse: options?.reverse, query: options?.query },
    { revalidate: 60 }
  );
  return {
    products: data.products.nodes.map((n) => transformProduct(n)),
    pageInfo: data.products.pageInfo,
  };
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  if (env.isMockMode) return mockGetProductByHandle(handle);

  const data = await storefrontFetch<GetProductByHandleData, GetProductByHandleVars>(
    GET_PRODUCT_BY_HANDLE_QUERY,
    { handle },
    { revalidate: 60, tags: [`product-${handle}`] }
  );
  if (!data.product) return null;
  return transformProduct(data.product);
}

export async function createCart(): Promise<Cart> {
  if (env.isMockMode) return mockCreateCart();
  const data = await storefrontFetch<{ cartCreate: { cart: Record<string, any> } }>(CREATE_CART_MUTATION, { input: {} }, { cache: 'no-store' });
  return transformCart(data.cartCreate.cart);
}

export async function getCart(cartId: string): Promise<Cart | null> {
  if (env.isMockMode) return mockGetCart();
  const data = await storefrontFetch<{ cart: Record<string, any> | null }>(GET_CART_QUERY, { cartId }, { cache: 'no-store' });
  if (!data.cart) return null;
  return transformCart(data.cart);
}

export async function addToCart(cartId: string, variantId: string, quantity: number = 1): Promise<Cart> {
  if (env.isMockMode) return mockAddToCart(variantId, quantity);
  const data = await storefrontFetch<{ cartLinesAdd: { cart: Record<string, any> } }>(ADD_TO_CART_MUTATION, { cartId, lines: [{ merchandiseId: variantId, quantity }] }, { cache: 'no-store' });
  return transformCart(data.cartLinesAdd.cart);
}

export async function updateCartLine(cartId: string, lineId: string, quantity: number): Promise<Cart> {
  if (env.isMockMode) return mockUpdateCartLine(lineId, quantity);
  const data = await storefrontFetch<{ cartLinesUpdate: { cart: Record<string, any> } }>(UPDATE_CART_MUTATION, { cartId, lines: [{ id: lineId, quantity }] }, { cache: 'no-store' });
  return transformCart(data.cartLinesUpdate.cart);
}

export async function removeFromCart(cartId: string, lineIds: string[]): Promise<Cart> {
  if (env.isMockMode) return mockRemoveFromCart(lineIds);
  const data = await storefrontFetch<{ cartLinesRemove: { cart: Record<string, any> } }>(REMOVE_FROM_CART_MUTATION, { cartId, lineIds }, { cache: 'no-store' });
  return transformCart(data.cartLinesRemove.cart);
}
