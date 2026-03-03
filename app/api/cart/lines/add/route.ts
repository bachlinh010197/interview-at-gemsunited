import { NextRequest, NextResponse } from 'next/server';
import { getCartId, setCartId } from '@/lib/cart/cartCookie';
import { createCart, addToCart } from '@/lib/shopify';

export async function POST(request: NextRequest) {
  const { variantId, quantity = 1 } = await request.json();
  let cartId = await getCartId();

  if (!cartId) {
    const newCart = await createCart();
    cartId = newCart.id;
    await setCartId(cartId);
  }

  const cart = await addToCart(cartId, variantId, quantity);
  return NextResponse.json({ cart });
}
