import type { EcommerceEvent, EcommerceItem } from '@/types/analytics';
import type { Product, ProductVariant } from '@/lib/shopify/types';

export function productToItem(product: Product, variant?: ProductVariant): EcommerceItem {
  return {
    item_id: variant?.id || product.id,
    item_name: product.title,
    item_brand: product.vendor,
    item_category: product.productType,
    price: variant ? parseFloat(variant.price.amount) : undefined,
    item_variant: variant?.title,
    quantity: 1,
  };
}

export function trackEcommerceEvent(event: EcommerceEvent) {
  if (typeof window === 'undefined') return;

  if (window.gtag) {
    window.gtag('event', event.event, { currency: event.currency, value: event.value, items: event.items });
  }

  if (window.fbq) {
    const map: Record<string, string> = { view_item: 'ViewContent', add_to_cart: 'AddToCart', begin_checkout: 'InitiateCheckout', purchase: 'Purchase' };
    if (map[event.event]) {
      window.fbq('track', map[event.event], { content_ids: event.items.map((i) => i.item_id), content_type: 'product', currency: event.currency, value: event.value });
    }
  }

  if (window.ttq) {
    const map: Record<string, string> = { view_item: 'ViewContent', add_to_cart: 'AddToCart', begin_checkout: 'InitiateCheckout', purchase: 'CompletePayment' };
    if (map[event.event]) {
      window.ttq.track(map[event.event], { content_id: event.items[0]?.item_id, content_type: 'product', currency: event.currency, value: event.value });
    }
  }
}
