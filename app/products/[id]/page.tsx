'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ShoppingCart, Star, ArrowLeft, Loader2, Check, X } from 'lucide-react';
import { Product } from '@/types/product';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { formatPrice, getDiscount } from '@/lib/utils';
import toast from 'react-hot-toast';

const FALLBACK_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="100%" height="100%" fill="#f1f5f9"/><text x="50%" y="50%" font-family="sans-serif" font-size="28" fill="#94a3b8" text-anchor="middle" dominant-baseline="middle">No Image</text></svg>`
  );

const specLabels: Record<string, string> = {
  processor: 'Processor',
  ram: 'RAM',
  storage: 'Storage',
  display: 'Display',
  battery: 'Battery',
  graphics: 'Graphics',
  weight: 'Weight',
  camera: 'Camera',
  screenSize: 'Screen Size',
  os: 'Operating System',
};

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const addItem = useCartStore((state) => state.addItem);
  const { isAdmin } = useAuthStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/products/${id}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then((data) => setProduct(data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-xl text-gray-700 mb-4">Product not found</p>
        <Link href="/products" className="text-primary-600 hover:text-primary-700 font-medium">
          Back to products
        </Link>
      </div>
    );
  }

  const discount = getDiscount(product);
  const images = product.images?.length ? product.images : [FALLBACK_IMAGE];
  const specEntries = Object.entries(product.specs || {}).filter(([, v]) => v);

  const handleAddToCart = () => {
    addItem(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <div className="relative h-96 bg-white rounded-xl border border-gray-100 overflow-hidden">
            <Image
              src={images[activeImage]}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-6"
              priority
            />
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white px-2.5 py-1 rounded-md text-sm font-semibold">
                {discount}% OFF
              </span>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-3 mt-4">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative h-20 w-20 rounded-lg border-2 overflow-hidden bg-white ${
                    activeImage === i ? 'border-primary-600' : 'border-gray-200'
                  }`}
                >
                  <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-contain p-1" sizes="80px" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-sm text-primary-600 font-medium uppercase tracking-wide">{product.brand}</p>
          <h1 className="text-3xl font-bold text-gray-900 mt-1">{product.name}</h1>

          <div className="flex items-center gap-3 mt-3">
            {product.rating ? (
              <span className="flex items-center gap-1 bg-green-600 text-white text-sm px-2 py-0.5 rounded">
                {product.rating} <Star className="h-3.5 w-3.5 fill-white" />
              </span>
            ) : null}
            {product.reviewCount ? <span className="text-sm text-gray-500">{product.reviewCount} reviews</span> : null}
            <span
              className={`inline-flex items-center gap-1 text-sm font-medium ${
                product.inStock ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {product.inStock ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          <div className="flex items-end gap-3 mt-5">
            <span className="text-4xl font-bold text-gray-900">{formatPrice(product.price)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-lg text-gray-400 line-through mb-1">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          <p className="text-gray-600 mt-5 leading-relaxed">{product.description}</p>

          {!isAdmin && (
            <div className="flex gap-4 mt-8">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </button>
              <Link
                href="/cart"
                className="px-6 py-3 border border-primary-600 text-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                View Cart
              </Link>
            </div>
          )}

          {specEntries.length > 0 && (
            <div className="mt-8 bg-white rounded-xl border border-gray-100 overflow-hidden">
              <h2 className="px-5 py-3 font-semibold text-gray-900 border-b border-gray-100 bg-gray-50">
                Specifications
              </h2>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-gray-100">
                  {specEntries.map(([key, value]) => (
                    <tr key={key}>
                      <td className="px-5 py-3 text-gray-500 w-1/3">{specLabels[key] || key}</td>
                      <td className="px-5 py-3 text-gray-900 font-medium">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
