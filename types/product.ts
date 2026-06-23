export type ProductCategory = 'laptop' | 'phone' | 'tablet' | 'accessory' | 'other';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  inStock: boolean;
  specs: ProductSpecs;
  searchKeywords?: string[];
  rating?: number;
  reviewCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductSpecs {
  processor?: string;
  ram?: string;
  storage?: string;
  display?: string;
  battery?: string;
  graphics?: string;
  os?: string;
  weight?: string;
  camera?: string;
  screenSize?: string;
  [key: string]: string | undefined;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface AppUser {
  uid: string;
  name?: string;
  email: string;
  isAdmin: boolean;
  phone?: string;
  address?: string;
  photoURL?: string;
  createdAt?: string;
}
