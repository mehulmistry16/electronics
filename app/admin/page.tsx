'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Package, PlusCircle, TrendingUp, AlertTriangle, IndianRupee } from 'lucide-react';
import { Product } from '@/types/product';
import { formatPrice } from '@/lib/utils';

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const totalProducts = products.length;
  const inStock = products.filter((p) => p.inStock).length;
  const outOfStock = totalProducts - inStock;
  const inventoryValue = products.reduce((sum, p) => sum + (p.price || 0), 0);

  const stats = [
    { label: 'Total Products', value: totalProducts, icon: Package, color: 'bg-blue-50 text-blue-600' },
    { label: 'In Stock', value: inStock, icon: TrendingUp, color: 'bg-green-50 text-green-600' },
    { label: 'Out of Stock', value: outOfStock, icon: AlertTriangle, color: 'bg-red-50 text-red-600' },
    { label: 'Catalogue Value', value: formatPrice(inventoryValue), icon: IndianRupee, color: 'bg-purple-50 text-purple-600' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Overview of your store</p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <PlusCircle className="h-5 w-5" />
          Add Product
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <div className={`inline-flex p-2.5 rounded-lg ${stat.color} mb-3`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{loading ? '—' : stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Recent Products</h2>
          <Link href="/admin/products" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            View all
          </Link>
        </div>
        {loading ? (
          <p className="text-gray-500 py-8 text-center">Loading...</p>
        ) : products.length === 0 ? (
          <p className="text-gray-500 py-8 text-center">No products yet. Add your first product!</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {products.slice(0, 5).map((product) => (
              <div key={product.id} className="flex items-center gap-4 py-3">
                <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                  <Image
                    src={product.images?.[0] || '/placeholder-product.png'}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{product.name}</p>
                  <p className="text-sm text-gray-500">{product.brand}</p>
                </div>
                <p className="font-semibold text-gray-900">{formatPrice(product.price)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
