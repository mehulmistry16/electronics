import { Product, ProductSpecs } from '@/types/product';

export function formatPrice(price: number): string {
  return `₹${Number(price || 0).toLocaleString('en-IN')}`;
}

export function getDiscount(product: Pick<Product, 'price' | 'originalPrice'>): number {
  if (!product.originalPrice || product.originalPrice <= product.price) return 0;
  return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
}

export function generateSearchKeywords(input: {
  name: string;
  brand: string;
  category: string;
  description?: string;
  specs?: ProductSpecs;
}): string[] {
  const parts: string[] = [
    input.name,
    input.brand,
    input.category,
    ...(input.specs ? Object.values(input.specs).filter(Boolean) : []) as string[],
  ];

  const text = parts.join(' ').toLowerCase();
  const tokens = text
    .replace(/[^a-z0-9.\s]/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 1);

  return Array.from(new Set(tokens));
}
