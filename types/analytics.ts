export type EcommerceEventName = 'view_item' | 'add_to_cart' | 'remove_from_cart' | 'begin_checkout' | 'purchase' | 'view_item_list';

export interface EcommerceItem {
  item_id: string;
  item_name: string;
  item_brand?: string;
  item_category?: string;
  price?: number;
  quantity?: number;
  item_variant?: string;
}

export interface EcommerceEvent {
  event: EcommerceEventName;
  currency?: string;
  value?: number;
  items: EcommerceItem[];
}
