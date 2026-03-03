export const env = {
  shopify: {
    storeDomain: process.env.SHOPIFY_STORE_DOMAIN || '',
    storefrontAccessToken: process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN || '',
    apiVersion: process.env.SHOPIFY_API_VERSION || '2024-10',
  },
  isMockMode:
    process.env.SHOPIFY_MOCK_MODE === 'true' ||
    !process.env.SHOPIFY_STORE_DOMAIN ||
    !process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN,
  site: {
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  },
};
