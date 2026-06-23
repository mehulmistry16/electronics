import { NextRequest, NextResponse } from 'next/server';
import { openai } from '@ai-sdk/openai';
import { generateObject } from 'ai';
import { z } from 'zod';
import { getAllProductsServer } from '@/lib/products-server';
import { Product } from '@/types/product';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const recommendationSchema = z.object({
  summary: z.string().describe('One or two sentence overview answering the user.'),
  reasoning: z.string().describe('Why the best product is recommended for this query.'),
  comparison: z.string().describe('Short comparison of the matching products. Empty string if only one match.'),
  matchingProductIds: z.array(z.string()).describe('IDs of products that match the request, best first.'),
  bestProductId: z.string().nullable().describe('ID of the single best recommendation, or null if none match.'),
});

type Recommendation = z.infer<typeof recommendationSchema>;

function toContext(products: Product[]) {
  return products.map((p) => ({
    id: p.id,
    name: p.name,
    brand: p.brand,
    category: p.category,
    price: p.price,
    inStock: p.inStock,
    rating: p.rating || null,
    specs: p.specs || {},
  }));
}

function extractQueryPreferences(query: string) {
  const q = query.toLowerCase();
  const budgetMatch = q.match(/(?:under|below|less than|upto|up to|max)\s*₹?\s*([\d,]+)\s*(k|lakh)?/);
  const budget = budgetMatch
    ? (() => {
        let n = parseInt(budgetMatch[1].replace(/,/g, ''), 10);
        if (budgetMatch[2] === 'k') n *= 1000;
        if (budgetMatch[2] === 'lakh') n *= 100000;
        return n;
      })()
    : null;
  const preferCheapest = /\b(?:cheapest|lowest price|lowest-priced|least expensive|affordable|budget friendly|budget-friendly)\b/.test(q);
  const categoryHint = ['phone', 'laptop', 'tablet', 'accessory'].find((cat) => q.includes(cat)) || null;

  return { budget, preferCheapest, categoryHint };
}

function keywordMatch(query: string, products: Product[]): Product[] {
  const q = query.toLowerCase();
  const { budget, preferCheapest, categoryHint } = extractQueryPreferences(q);

  const tokens = q
    .replace(/[^a-z0-9.\s]/g, ' ')
    .split(/\s+/)
    .filter((t) =>
      t.length > 1 &&
      !['the', 'with', 'and', 'for', 'best', 'want', 'need', 'under', 'below', 'cheapest', 'lowest', 'least', 'price', 'affordable', 'budget', 'friendly'].includes(t),
    );

  const scored = products
    .map((p) => {
      const haystack = [
        p.name,
        p.brand,
        p.category,
        p.description,
        ...(p.searchKeywords || []),
        ...Object.values(p.specs || {}),
      ]
        .join(' ')
        .toLowerCase();

      let score = 0;
      for (const token of tokens) {
        if (haystack.includes(token)) score += 1;
      }

      if (categoryHint && p.category === categoryHint) score += 2;
      if (budget && p.price <= budget) score += 4;
      if (budget && p.price > budget) score -= 10;
      if (preferCheapest) score += Math.max(0, 4 - Math.floor(p.price / 20000));
      if (p.inStock) score += 0.5;

      return { product: p, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.product.price - b.product.price;
    });

  if (scored.length === 0) {
    if (budget) {
      return products.filter((p) => p.price <= budget!).sort((a, b) => a.price - b.price);
    }
    if (preferCheapest && categoryHint) {
      return products
        .filter((p) => p.category === categoryHint)
        .sort((a, b) => a.price - b.price);
    }
  }

  return scored.map((s) => s.product);
}

function buildFallback(query: string, products: Product[]): Recommendation {
  const { preferCheapest, categoryHint } = extractQueryPreferences(query);
  let matches = keywordMatch(query, products).slice(0, 6);

  if (matches.length === 0 && preferCheapest && categoryHint) {
    matches = products.filter((p) => p.category === categoryHint).sort((a, b) => a.price - b.price).slice(0, 6);
  }

  const best = matches[0] || null;
  return {
    summary: matches.length
      ? `I found ${matches.length} product(s) that match "${query}".`
      : `I couldn't find an exact match for "${query}", but here are some options to consider.`,
    reasoning: best
      ? `${best.name} by ${best.brand} is the closest match at ₹${best.price.toLocaleString('en-IN')}, offering ${[
          best.specs?.processor,
          best.specs?.ram,
          best.specs?.storage,
        ]
          .filter(Boolean)
          .join(', ')}.`
      : 'Try refining your search with a brand, budget, or specification.',
    comparison:
      matches.length > 1
        ? matches
            .map((m) => `${m.name} — ₹${m.price.toLocaleString('en-IN')}`)
            .join(' vs ')
        : '',
    matchingProductIds: matches.map((m) => m.id),
    bestProductId: best?.id || null,
  };
}

export async function POST(req: NextRequest) {
  try {
    const { query } = await req.json();
    if (!query || typeof query !== 'string' || !query.trim()) {
      return NextResponse.json({ error: 'A query is required.' }, { status: 400 });
    }

    const products = await getAllProductsServer();

    if (products.length === 0) {
      return NextResponse.json({
        answer: {
          summary: 'There are no products in the catalogue yet.',
          reasoning: 'Once products are added by an admin, I can recommend the best match for you.',
          comparison: '',
        },
        matchingProducts: [],
        bestProduct: null,
      });
    }

    let recommendation: Recommendation;

    if (process.env.OPENAI_API_KEY) {
      try {
        const { object } = await generateObject({
          model: openai('gpt-4o-mini'),
          schema: recommendationSchema,
          system:
            'You are an expert shopping assistant for an Indian electronics store. ' +
            'You must ONLY recommend products from the provided catalogue and ONLY use the exact `id` values given. ' +
            'Understand brand, price range/budget (₹), storage, RAM, processor, graphics, category, battery and display from the user query. ' +
            'If the user asks for the cheapest, lowest price, or least expensive option, prioritize the most affordable relevant match. ' +
            'Pick the products that genuinely match the requirements. If the user gives a budget, never recommend products above it. ' +
            'Order matchingProductIds best-first and set bestProductId to the single strongest match. ' +
            'Prices are in Indian Rupees (₹).',
          prompt:
            `User query: "${query}"\n\n` +
            `Product catalogue (JSON):\n${JSON.stringify(toContext(products))}\n\n` +
            'Return the structured recommendation.',
        });
        recommendation = object;
      } catch (aiError) {
        console.error('AI generateObject failed, using fallback:', aiError);
        recommendation = buildFallback(query, products);
      }
    } else {
      recommendation = buildFallback(query, products);
    }

    const byId = new Map(products.map((p) => [p.id, p]));
    let matchingProducts = recommendation.matchingProductIds
      .map((id) => byId.get(id))
      .filter((p): p is Product => Boolean(p));

    if (matchingProducts.length === 0) {
      const fb = buildFallback(query, products);
      matchingProducts = fb.matchingProductIds.map((id) => byId.get(id)).filter((p): p is Product => Boolean(p));
      if (!recommendation.bestProductId) recommendation.bestProductId = fb.bestProductId;
      if (!recommendation.matchingProductIds.length) recommendation.summary = fb.summary;
    }

    const bestProduct =
      (recommendation.bestProductId && byId.get(recommendation.bestProductId)) || matchingProducts[0] || null;

    return NextResponse.json({
      answer: {
        summary: recommendation.summary,
        reasoning: recommendation.reasoning,
        comparison: recommendation.comparison,
      },
      matchingProducts,
      bestProduct,
    });
  } catch (error: any) {
    console.error('AI assistant error:', error);
    return NextResponse.json({ error: error.message || 'Something went wrong.' }, { status: 500 });
  }
}
