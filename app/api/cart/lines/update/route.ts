import { NextRequest, NextResponse } from 'next/server';
import { getCartId } from '@/lib/cart/cartCookie';
import { updateCartLine } from '@/lib/shopify';

export async function POST(request: NextRequest) {
  const { lineId, quantity } = await request.json();
  const cartId = await getCartId();
  if (!cartId) return NextResponse.json({ error: 'No cart found' }, { status: 400 });
  const cart = await updateCartLine(cartId, lineId, quantity);
  return NextResponse.json({ cart });
}
