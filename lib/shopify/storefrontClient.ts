import { env } from '@/lib/env';
import type { StorefrontResponse } from './types';

interface FetchOptions {
  cache?: RequestCache;
  revalidate?: number;
  tags?: string[];
}

export async function storefrontFetch<TData, TVars = Record<string, unknown>>(
  query: string,
  variables?: TVars,
  options: FetchOptions = {}
): Promise<TData> {
  const { storeDomain, storefrontAccessToken, apiVersion } = env.shopify;
  const url = `https://${storeDomain}/api/${apiVersion}/graphql.json`;

  const fetchOptions: RequestInit & { next?: { revalidate?: number; tags?: string[] } } = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': storefrontAccessToken,
    },
    body: JSON.stringify({ query, variables }),
  };

  if (options.cache) fetchOptions.cache = options.cache;
  if (options.revalidate !== undefined || options.tags) {
    fetchOptions.next = {};
    if (options.revalidate !== undefined) fetchOptions.next.revalidate = options.revalidate;
    if (options.tags) fetchOptions.next.tags = options.tags;
  }

  const response = await fetch(url, fetchOptions);
  if (!response.ok) {
    throw new Error(`Shopify API error: ${response.status} ${response.statusText}`);
  }

  const json: StorefrontResponse<TData> = await response.json();
  if (json.errors?.length) {
    throw new Error(`Shopify GraphQL errors: ${json.errors.map((e) => e.message).join(', ')}`);
  }

  return json.data;
}
