import { NextResponse } from 'next/server';
import { getCartId } from '@/lib/cart/cartCookie';
import { getCart } from '@/lib/shopify';

export async function GET() {
  const cartId = await getCartId();
  if (!cartId) return NextResponse.json({ cart: null });
  const cart = await getCart(cartId);
  return NextResponse.json({ cart });
}
