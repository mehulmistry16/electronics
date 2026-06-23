import { getAdminFirestore } from '@/lib/firebase-admin';
import { Product } from '@/types/product';

export async function getAllProductsServer(): Promise<Product[]> {
  try {
    if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
      const db = getAdminFirestore();
      const snapshot = await db.collection('products').get();
      return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<Product, 'id'>),
      }));
    }
  } catch (error) {
    console.error('Admin SDK product fetch failed, falling back to REST:', error);
  }

  try {
    const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/products?pageSize=300`;
    const res = await fetch(url, { cache: 'no-store' });
    const data = await res.json();
    return (data.documents || []).map((doc: any) => parseRestDocument(doc));
  } catch (error) {
    console.error('REST product fetch failed:', error);
    return [];
  }
}

function parseRestValue(value: any): any {
  if (value == null) return undefined;
  if ('stringValue' in value) return value.stringValue;
  if ('integerValue' in value) return parseInt(value.integerValue, 10);
  if ('doubleValue' in value) return value.doubleValue;
  if ('booleanValue' in value) return value.booleanValue;
  if ('arrayValue' in value) {
    return (value.arrayValue.values || []).map((v: any) => parseRestValue(v));
  }
  if ('mapValue' in value) {
    const out: Record<string, any> = {};
    const fields = value.mapValue.fields || {};
    for (const key of Object.keys(fields)) {
      out[key] = parseRestValue(fields[key]);
    }
    return out;
  }
  return undefined;
}

function parseRestDocument(doc: any): Product {
  const fields = doc.fields || {};
  const parsed: Record<string, any> = {};
  for (const key of Object.keys(fields)) {
    parsed[key] = parseRestValue(fields[key]);
  }
  return {
    id: doc.name.split('/').pop(),
    name: parsed.name || '',
    brand: parsed.brand || '',
    category: parsed.category || 'other',
    price: parsed.price || 0,
    originalPrice: parsed.originalPrice,
    description: parsed.description || '',
    images: parsed.images || [],
    inStock: parsed.inStock ?? true,
    specs: parsed.specs || {},
    searchKeywords: parsed.searchKeywords || [],
    rating: parsed.rating,
    reviewCount: parsed.reviewCount,
    createdAt: parsed.createdAt || '',
    updatedAt: parsed.updatedAt || '',
  };
}
