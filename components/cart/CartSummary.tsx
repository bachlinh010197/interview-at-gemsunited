import { formatMoney } from '@/lib/utils/money';
import { Button } from '@/components/ui/Button';
import type { Cart } from '@/lib/shopify/types';

export function CartSummary({ cart }: { cart: Cart }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
      <h2 className="text-lg font-medium text-gray-900">Order Summary</h2>
      <dl className="mt-4 space-y-3">
        <div className="flex justify-between text-sm">
          <dt className="text-gray-500">Subtotal</dt>
          <dd className="font-medium text-gray-900">{formatMoney(cart.cost.subtotalAmount.amount, cart.cost.subtotalAmount.currencyCode)}</dd>
        </div>
        {cart.cost.totalTaxAmount && (
          <div className="flex justify-between text-sm">
            <dt className="text-gray-500">Tax</dt>
            <dd className="font-medium text-gray-900">{formatMoney(cart.cost.totalTaxAmount.amount, cart.cost.totalTaxAmount.currencyCode)}</dd>
          </div>
        )}
        <div className="border-t border-gray-200 pt-3">
          <div className="flex justify-between">
            <dt className="text-base font-medium text-gray-900">Total</dt>
            <dd className="text-base font-semibold text-gray-900">{formatMoney(cart.cost.totalAmount.amount, cart.cost.totalAmount.currencyCode)}</dd>
          </div>
        </div>
      </dl>
      <a href={cart.checkoutUrl} className="mt-6 block">
        <Button size="lg" className="w-full">Proceed to Checkout</Button>
      </a>
    </div>
  );
}
