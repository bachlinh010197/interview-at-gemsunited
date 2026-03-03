import { ProductCard } from './ProductCard';
import type { Product } from '@/lib/shopify/types';

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return <div className="py-16 text-center text-gray-500">No products found.</div>;
  }
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
