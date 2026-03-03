import { describe, it, expect } from 'vitest';
import { formatMoney, calculateDiscount } from '@/lib/utils/money';

describe('formatMoney', () => {
  it('formats USD correctly', () => {
    expect(formatMoney('129.99', 'USD')).toBe('$129.99');
  });

  it('formats zero', () => {
    expect(formatMoney('0.00', 'USD')).toBe('$0.00');
  });

  it('formats EUR', () => {
    expect(formatMoney('89.99', 'EUR')).toContain('89.99');
  });
});

describe('calculateDiscount', () => {
  it('calculates percentage discount', () => {
    expect(calculateDiscount('129.99', '159.99')).toBe(19);
  });

  it('returns null when no compare price', () => {
    expect(calculateDiscount('100', null)).toBeNull();
  });

  it('returns null when compare price is lower', () => {
    expect(calculateDiscount('100', '50')).toBeNull();
  });
});
