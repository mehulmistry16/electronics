'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '@/types/product';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { formatPrice, getDiscount } from '@/lib/utils';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
}

const FALLBACK_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="100%" height="100%" fill="#f8fafc"/><text x="50%" y="50%" font-family="sans-serif" font-size="18" fill="#94a3b8" text-anchor="middle" dominant-baseline="middle">No Image</text></svg>`
  );

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { isAdmin } = useAuthStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    toast.success(`${product.name} added to cart!`);
  };

  const discount = getDiscount(product);

  return (
    <Link href={`/products/${product.id}`} className="group block h-full">
      <article className="card h-full flex flex-col overflow-hidden hover:shadow-card-hover hover:border-primary-100 transition-all duration-300 group-hover:-translate-y-0.5">
        <div className="relative h-52 bg-gradient-to-b from-slate-50 to-white p-4">
          <Image
            src={product.images?.[0] || FALLBACK_IMAGE}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-contain p-3 group-hover:scale-105 transition-transform duration-500"
          />
          {discount > 0 && (
            <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
              {discount}% OFF
            </span>
          )}
          <span className="absolute top-3 right-3 px-2 py-0.5 bg-white/90 backdrop-blur text-[10px] font-semibold uppercase tracking-wider text-slate-500 rounded-md border border-slate-100">
            {product.category}
          </span>
          {!product.inStock && (
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center">
              <span className="text-white text-sm font-semibold px-3 py-1 bg-slate-900/80 rounded-lg">Out of Stock</span>
            </div>
          )}
        </div>

        <div className="p-4 flex flex-col flex-1 border-t border-slate-50">
          <p className="text-xs font-medium text-primary-600 mb-1">{product.brand}</p>
          <h3 className="text-sm font-semibold text-slate-900 mb-2 line-clamp-2 leading-snug min-h-[2.5rem] group-hover:text-primary-700 transition-colors">
            {product.name}
          </h3>

          {product.rating ? (
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-0.5 bg-emerald-600 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                {product.rating}
                <Star className="h-3 w-3 fill-white" />
              </span>
              <span className="text-xs text-slate-400">({product.reviewCount || 0})</span>
            </div>
          ) : (
            <div className="mb-3 h-5" />
          )}

          <div className="mt-auto flex items-end justify-between gap-2">
            <div>
              <p className="text-lg font-bold text-slate-900">{formatPrice(product.price)}</p>
              {product.originalPrice && product.originalPrice > product.price && (
                <p className="text-xs text-slate-400 line-through">{formatPrice(product.originalPrice)}</p>
              )}
            </div>
            {!isAdmin && (
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex items-center gap-1.5 px-3 py-2 bg-primary-600 text-white text-xs font-semibold rounded-xl hover:bg-primary-700 transition-colors disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="h-4 w-4" />
                Add
              </button>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
