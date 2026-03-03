'use client';

import type { ProductVariant } from '@/lib/shopify/types';

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedVariantId: string;
  onVariantChange: (variantId: string) => void;
}

export function VariantSelector({ variants, selectedVariantId, onVariantChange }: VariantSelectorProps) {
  const optionNames = variants[0]?.selectedOptions.map((o) => o.name) ?? [];
  const selectedVariant = variants.find((v) => v.id === selectedVariantId);

  function handleOptionChange(optionName: string, value: string) {
    const currentOptions = selectedVariant?.selectedOptions.map((o) => ({
      ...o,
      value: o.name === optionName ? value : o.value,
    })) ?? [];

    const match = variants.find((v) =>
      v.selectedOptions.every((o) => currentOptions.some((co) => co.name === o.name && co.value === o.value))
    );
    if (match) onVariantChange(match.id);
  }

  return (
    <div className="space-y-4">
      {optionNames.map((name) => {
        const values = [...new Set(variants.map((v) => v.selectedOptions.find((o) => o.name === name)?.value).filter(Boolean))] as string[];
        return (
          <fieldset key={name}>
            <legend className="text-sm font-medium text-gray-900">{name}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {values.map((value) => {
                const isSelected = selectedVariant?.selectedOptions.some((o) => o.name === name && o.value === value);
                return (
                  <button
                    key={value}
                    onClick={() => handleOptionChange(name, value)}
                    className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${isSelected ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-200 text-gray-700 hover:border-gray-400'}`}
                    aria-pressed={isSelected}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}
