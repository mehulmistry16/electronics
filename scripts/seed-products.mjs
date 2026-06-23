import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const __dirname = dirname(fileURLToPath(import.meta.url));
const force = process.argv.includes('--force');

function loadEnv() {
  try {
    const envPath = join(__dirname, '..', '.env');
    const lines = readFileSync(envPath, 'utf8').split('\n');
    for (const line of lines) {
      const idx = line.indexOf('=');
      if (idx === -1 || line.startsWith('#')) continue;
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim();
      if (!process.env[key]) process.env[key] = val;
    }
  } catch {
    console.error('Could not read .env file. Make sure FIREBASE_SERVICE_ACCOUNT_KEY is set.');
    process.exit(1);
  }
}

function generateSearchKeywords(product) {
  const parts = [
    product.name,
    product.brand,
    product.category,
    product.description,
    ...Object.values(product.specs || {}),
  ];
  const text = parts.join(' ').toLowerCase();
  const tokens = text
    .replace(/[^a-z0-9.\s]/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 1);
  return [...new Set(tokens)];
}

loadEnv();

const saKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
if (!saKey) {
  console.error('Missing FIREBASE_SERVICE_ACCOUNT_KEY in .env');
  process.exit(1);
}

const serviceAccount = JSON.parse(saKey);
if (!getApps().length) {
  initializeApp({ credential: cert(serviceAccount) });
}

const db = getFirestore();
const products = JSON.parse(readFileSync(join(__dirname, 'products-data.json'), 'utf8'));
const now = new Date().toISOString();

async function main() {
  const existing = await db.collection('products').get();

  if (!existing.empty && !force) {
    console.log(`\n⚠️  ${existing.size} product(s) already in Firestore.`);
    console.log('   Run "npm run seed:force" to replace them.\n');
    const byCategory = {};
    existing.docs.forEach((doc) => {
      const cat = doc.data().category || 'unknown';
      byCategory[cat] = (byCategory[cat] || 0) + 1;
    });
    console.log('   Current breakdown:');
    Object.entries(byCategory).forEach(([cat, count]) => console.log(`   • ${cat}: ${count}`));
    return;
  }

  if (force && !existing.empty) {
    console.log(`\n🗑️  Deleting ${existing.size} existing product(s)...`);
    const batch = db.batch();
    existing.docs.forEach((doc) => batch.delete(doc.ref));
    await batch.commit();
  }

  console.log(`\n📦 Seeding ${products.length} products...\n`);

  const batch = db.batch();
  products.forEach((product) => {
    const ref = db.collection('products').doc();
    batch.set(ref, {
      ...product,
      searchKeywords: generateSearchKeywords(product),
      createdAt: now,
      updatedAt: now,
    });
    console.log(`   ✓ [${product.category}] ${product.name}`);
  });

  await batch.commit();

  const counts = {};
  products.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });

  console.log('\n✅ Done! Products added to Firestore:\n');
  Object.entries(counts).forEach(([cat, count]) => console.log(`   • ${cat}: ${count}`));
  console.log(`   • Total: ${products.length}\n`);
}

main().catch((err) => {
  console.error('\n❌ Seed failed:', err.message);
  process.exit(1);
});
