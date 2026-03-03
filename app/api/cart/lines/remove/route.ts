import { NextRequest, NextResponse } from 'next/server';
import { getCartId } from '@/lib/cart/cartCookie';
import { removeFromCart } from '@/lib/shopify';

export async function POST(request: NextRequest) {
  const { lineIds } = await request.json();
  const cartId = await getCartId();
  if (!cartId) return NextResponse.json({ error: 'No cart found' }, { status: 400 });
  const cart = await removeFromCart(cartId, lineIds);
  return NextResponse.json({ cart });
}
