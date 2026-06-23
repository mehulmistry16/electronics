'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Loader2, Link2, X, Save, Plus, ImageIcon } from 'lucide-react';
import { Product, ProductCategory, ProductSpecs } from '@/types/product';
import { generateSearchKeywords } from '@/lib/utils';
import toast from 'react-hot-toast';

interface ProductFormProps {
  product?: Product;
}

interface FormState {
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice: number;
  description: string;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  images: string[];
  specs: ProductSpecs;
}

const emptyForm: FormState = {
  name: '',
  brand: '',
  category: 'laptop',
  price: 0,
  originalPrice: 0,
  description: '',
  inStock: true,
  rating: 0,
  reviewCount: 0,
  images: [],
  specs: {
    processor: '',
    ram: '',
    storage: '',
    display: '',
    battery: '',
    graphics: '',
    weight: '',
  },
};

const specFields: { key: keyof ProductSpecs; label: string; placeholder: string }[] = [
  { key: 'processor', label: 'Processor', placeholder: 'e.g. Apple M3 Pro 11-core' },
  { key: 'ram', label: 'RAM', placeholder: 'e.g. 16GB' },
  { key: 'storage', label: 'Storage', placeholder: 'e.g. 512GB SSD' },
  { key: 'display', label: 'Display', placeholder: 'e.g. 14.2-inch Liquid Retina XDR' },
  { key: 'battery', label: 'Battery', placeholder: 'e.g. Up to 18 hours' },
  { key: 'graphics', label: 'Graphics', placeholder: 'e.g. 14-core GPU / RTX 4060' },
  { key: 'weight', label: 'Weight', placeholder: 'e.g. 1.55 kg' },
];

const SAMPLE_IMAGE =
  'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800';

export default function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [form, setForm] = useState<FormState>(
    product
      ? {
          name: product.name,
          brand: product.brand,
          category: product.category,
          price: product.price,
          originalPrice: product.originalPrice || 0,
          description: product.description,
          inStock: product.inStock,
          rating: product.rating || 0,
          reviewCount: product.reviewCount || 0,
          images: product.images || [],
          specs: { ...emptyForm.specs, ...product.specs },
        }
      : emptyForm
  );

  const update = (patch: Partial<FormState>) => setForm((f) => ({ ...f, ...patch }));
  const updateSpec = (key: keyof ProductSpecs, value: string) =>
    setForm((f) => ({ ...f, specs: { ...f.specs, [key]: value } }));

  const addImageUrl = () => {
    const url = imageUrl.trim();
    if (!url) return;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      toast.error('Enter a valid URL starting with http:// or https://');
      return;
    }
    if (form.images.includes(url)) {
      toast.error('This image URL is already added');
      return;
    }
    update({ images: [...form.images, url] });
    setImageUrl('');
  };

  const removeImage = (url: string) => {
    update({ images: form.images.filter((img) => img !== url) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.images.length === 0) {
      toast.error('Please add at least one image URL');
      return;
    }
    setSaving(true);
    try {
      const cleanSpecs: ProductSpecs = {};
      for (const [k, v] of Object.entries(form.specs)) {
        if (v && v.trim()) cleanSpecs[k] = v.trim();
      }

      const payload = {
        name: form.name,
        brand: form.brand,
        category: form.category,
        price: Number(form.price),
        originalPrice: form.originalPrice ? Number(form.originalPrice) : null,
        description: form.description,
        inStock: form.inStock,
        rating: Number(form.rating) || 0,
        reviewCount: Number(form.reviewCount) || 0,
        images: form.images,
        specs: cleanSpecs,
        searchKeywords: generateSearchKeywords({
          name: form.name,
          brand: form.brand,
          category: form.category,
          description: form.description,
          specs: cleanSpecs,
        }),
      };

      const url = product ? `/api/products/${product.id}` : '/api/products';
      const method = product ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Failed to save product');
      }

      toast.success(`Product ${product ? 'updated' : 'created'} successfully`);
      router.push('/admin/products');
      router.refresh();
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500';
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1.5';

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold mb-5">Basic Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Product Name *</label>
            <input className={inputClass} required value={form.name} onChange={(e) => update({ name: e.target.value })} />
          </div>
          <div>
            <label className={labelClass}>Brand *</label>
            <input className={inputClass} required value={form.brand} onChange={(e) => update({ brand: e.target.value })} />
          </div>
          <div>
            <label className={labelClass}>Category *</label>
            <select
              className={inputClass}
              value={form.category}
              onChange={(e) => update({ category: e.target.value as ProductCategory })}
            >
              <option value="laptop">Laptop</option>
              <option value="phone">Phone</option>
              <option value="tablet">Tablet</option>
              <option value="accessory">Accessory</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="flex items-center gap-3 pt-7">
            <input
              id="inStock"
              type="checkbox"
              checked={form.inStock}
              onChange={(e) => update({ inStock: e.target.checked })}
              className="h-5 w-5 text-primary-600 rounded border-gray-300 focus:ring-primary-500"
            />
            <label htmlFor="inStock" className="text-sm font-medium text-gray-700">
              Product is in stock
            </label>
          </div>
          <div>
            <label className={labelClass}>Price (₹) *</label>
            <input
              type="number"
              min={0}
              className={inputClass}
              required
              value={form.price}
              onChange={(e) => update({ price: Number(e.target.value) })}
            />
          </div>
          <div>
            <label className={labelClass}>Original Price (₹)</label>
            <input
              type="number"
              min={0}
              className={inputClass}
              value={form.originalPrice}
              onChange={(e) => update({ originalPrice: Number(e.target.value) })}
            />
          </div>
          <div>
            <label className={labelClass}>Rating (0-5)</label>
            <input
              type="number"
              min={0}
              max={5}
              step={0.1}
              className={inputClass}
              value={form.rating}
              onChange={(e) => update({ rating: Number(e.target.value) })}
            />
          </div>
          <div>
            <label className={labelClass}>Review Count</label>
            <input
              type="number"
              min={0}
              className={inputClass}
              value={form.reviewCount}
              onChange={(e) => update({ reviewCount: Number(e.target.value) })}
            />
          </div>
        </div>
        <div className="mt-5">
          <label className={labelClass}>Description *</label>
          <textarea
            rows={4}
            required
            className={inputClass}
            value={form.description}
            onChange={(e) => update({ description: e.target.value })}
          />
        </div>
      </section>

      <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-1">
          <ImageIcon className="h-5 w-5 text-primary-600" />
          <h2 className="text-lg font-semibold">Product Images *</h2>
        </div>
        <p className="text-sm text-gray-500 mb-5">
          Paste image URLs (e.g. from Unsplash). The first image is used as the cover.
        </p>

        <div className="flex gap-2 mb-4">
          <div className="relative flex-1">
            <Link2 className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addImageUrl())}
              placeholder="https://images.unsplash.com/photo-..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <button
            type="button"
            onClick={addImageUrl}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setImageUrl(SAMPLE_IMAGE);
          }}
          className="text-xs text-primary-600 hover:text-primary-700 mb-4"
        >
          Use sample laptop image URL
        </button>

        {form.images.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {form.images.map((url, index) => (
              <div key={url} className="relative group rounded-lg border border-gray-200 overflow-hidden bg-gray-50">
                {index === 0 && (
                  <span className="absolute top-2 left-2 z-10 text-xs font-medium bg-primary-600 text-white px-2 py-0.5 rounded">
                    Cover
                  </span>
                )}
                <div className="relative h-28 w-full">
                  <Image src={url} alt={`Product ${index + 1}`} fill className="object-contain p-2" sizes="200px" />
                </div>
                <button
                  type="button"
                  onClick={() => removeImage(url)}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 shadow hover:bg-red-600"
                  aria-label="Remove image"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
                <p className="px-2 py-1.5 text-xs text-gray-400 truncate border-t border-gray-100">{url}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="border-2 border-dashed border-gray-200 rounded-lg py-10 text-center text-gray-400">
            <ImageIcon className="h-10 w-10 mx-auto mb-2 opacity-40" />
            <p className="text-sm">No images added yet</p>
          </div>
        )}
      </section>

      <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold mb-5">Specifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {specFields.map((field) => (
            <div key={String(field.key)}>
              <label className={labelClass}>{field.label}</label>
              <input
                className={inputClass}
                placeholder={field.placeholder}
                value={form.specs[field.key] || ''}
                onChange={(e) => updateSpec(field.key, e.target.value)}
              />
            </div>
          ))}
        </div>
      </section>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:bg-gray-400"
        >
          {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
          {product ? 'Update Product' : 'Create Product'}
        </button>
        <button
          type="button"
          onClick={() => router.push('/admin/products')}
          className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
