import { NextResponse } from 'next/server';
import { setCartId } from '@/lib/cart/cartCookie';
import { createCart } from '@/lib/shopify';

export async function POST() {
  const cart = await createCart();
  await setCartId(cart.id);
  return NextResponse.json({ cart });
}
