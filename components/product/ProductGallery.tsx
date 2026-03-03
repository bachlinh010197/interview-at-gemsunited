'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { ProductImage } from '@/lib/shopify/types';

export function ProductGallery({ images, title }: { images: ProductImage[]; title: string }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (images.length === 0) {
    return <div className="flex aspect-square items-center justify-center rounded-xl bg-gray-100 text-6xl text-gray-300">📦</div>;
  }

  return (
    <div className="space-y-4">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100">
        <Image
          src={images[selectedIndex].url}
          alt={images[selectedIndex].altText || title}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
          priority
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {images.map((image, i) => (
            <button
              key={image.url}
              onClick={() => setSelectedIndex(i)}
              className={`relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${i === selectedIndex ? 'border-primary-600' : 'border-transparent hover:border-gray-300'}`}
              aria-label={`View image ${i + 1}`}
            >
              <Image src={image.url} alt={image.altText || `${title} ${i + 1}`} fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
