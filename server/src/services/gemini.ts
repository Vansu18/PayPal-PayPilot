import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import { SEEDED_PRODUCTS } from '../data/products.js';
import { Product, AssistantQueryRequest, AssistantQueryResponse, ComparisonResponse, SpendingRules } from '../types.js';
import { getSpendingRules, evaluateSpendRules } from './rulesEngine.js';

dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';

let genAI: GoogleGenerativeAI | null = null;
if (GEMINI_API_KEY && GEMINI_API_KEY !== 'your_gemini_api_key_here') {
  try {
    genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  } catch (err) {
    console.warn('Failed to initialize GoogleGenerativeAI instance:', err);
  }
}

export function isGeminiConfigured(): boolean {
  return !!genAI;
}

/**
 * Intelligent Heuristic Fallback Assistant
 * Ensures complete agentic functionality even before user configures a live Gemini API key
 */
function heuristicAssistant(
  message: string,
  rules: SpendingRules
): AssistantQueryResponse {
  const query = message.toLowerCase();
  
  // Extract potential budget constraints from text (e.g. "under $350", "budget 500", "below 200")
  let budgetConstraint: number | null = null;
  const budgetMatch = query.match(/(?:under|below|budget|less than|up to)\s*\$?(\d+)/i);
  if (budgetMatch && budgetMatch[1]) {
    budgetConstraint = parseFloat(budgetMatch[1]);
  }

  // Filter products by query keywords & tags
  let scoredProducts = SEEDED_PRODUCTS.map((prod) => {
    let score = 0;
    const prodName = prod.name.toLowerCase();
    const prodDesc = prod.description.toLowerCase();
    const prodCat = prod.category.toLowerCase();
    const prodTags = prod.tags.map((t) => t.toLowerCase());

    const keywords = query.split(/\s+/).filter((w) => w.length > 2);
    for (const kw of keywords) {
      if (prodName.includes(kw)) score += 10;
      if (prodCat.includes(kw)) score += 8;
      if (prodTags.some((t) => t.includes(kw))) score += 6;
      if (prodDesc.includes(kw)) score += 3;
    }

    // Category boosts
    if (query.includes('headphone') || query.includes('sound') || query.includes('audio') || query.includes('mic')) {
      if (prod.category === 'Audio & Sound') score += 15;
    }
    if (query.includes('keyboard') || query.includes('monitor') || query.includes('mouse') || query.includes('dock') || query.includes('coder') || query.includes('dev')) {
      if (prod.category === 'Developer Gear') score += 15;
    }
    if (query.includes('chair') || query.includes('desk') || query.includes('ergonomic') || query.includes('back') || query.includes('posture')) {
      if (prod.category === 'Ergonomics') score += 15;
    }
    if (query.includes('light') || query.includes('lamp') || query.includes('tablet') || query.includes('yubikey') || query.includes('security') || query.includes('power bank')) {
      if (prod.category === 'Smart Productivity') score += 15;
    }

    // Budget filtering / scoring
    if (budgetConstraint !== null) {
      if (prod.price <= budgetConstraint) {
        score += 20;
      } else {
        score -= 50; // heavily penalize over-budget items
      }
    }

    return { product: prod, score };
  });

  scoredProducts = scoredProducts.sort((a, b) => b.score - a.score);
  const matched = scoredProducts.filter((p) => p.score > 0).slice(0, 4);

  // If no direct keyword match, recommend top featured products within budget
  const finalMatches = matched.length > 0 
    ? matched.map((m) => m.product) 
    : SEEDED_PRODUCTS.filter((p) => p.isFeatured).slice(0, 3);

  const topPick = finalMatches[0];
  const alternatives = finalMatches.slice(1);

  // Analyze policy
  const estCost = topPick ? topPick.price : 0;
  const withinPolicy = estCost <= rules.maxSingleTransaction && (rules.currentMonthlySpend + estCost) <= rules.monthlyBudget;
  const policyNote = withinPolicy 
    ? `Matches your spending threshold (Under $${rules.maxSingleTransaction} single-item cap).`
    : `Exceeds single item limit of $${rules.maxSingleTransaction} by $${(estCost - rules.maxSingleTransaction).toFixed(2)}. Requires explicit approval.`;

  let replyText = '';
  if (topPick) {
    replyText = `I analyzed your request for "${message}". Based on performance, user feedback (${topPick.rating}★), and your spending limits, I recommend the **${topPick.name}** at **$${topPick.price.toFixed(2)}**.\n\n` +
      `**Key Advantage:** ${topPick.summary}\n` +
      `**Purchase Rule Check:** ${policyNote}\n\n` +
      `Would you like me to stage this in your cart or compare it side-by-side with ${alternatives.length > 0 ? alternatives[0].name : 'alternatives'}?`;
  } else {
    replyText = `I examined the catalog against your requirements. Here are the top vetted productivity options matching your preferences.`;
  }

  return {
    reply: replyText,
    matchedProductIds: finalMatches.map((p) => p.id),
    recommendedProductId: topPick ? topPick.id : undefined,
    alternativeProductIds: alternatives.map((p) => p.id),
    suggestedPrompts: [
      'Compare this with another model',
      'Check spending rule impact on this item',
      'Find me a budget alternative under $200',
      'Add top recommendation to my cart',
    ],
    budgetAnalysis: {
      estimatedCost: estCost,
      withinPolicy,
      policyNote,
    },
    isAIFallback: true,
  };
}

/**
 * Handle conversational user prompt using Gemini 1.5/2.0 Flash or Fallback
 */
export async function queryShoppingAssistant(req: AssistantQueryRequest): Promise<AssistantQueryResponse> {
  const rules = getSpendingRules();

  if (!genAI) {
    return heuristicAssistant(req.message, rules);
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const catalogSummary = SEEDED_PRODUCTS.map((p) => ({
      id: p.id,
      name: p.name,
      brand: p.brand,
      category: p.category,
      price: p.price,
      rating: p.rating,
      summary: p.summary,
      valueScore: p.valueScore,
      tags: p.tags,
      specs: p.specs,
    }));

    const systemPrompt = `
You are PayPilot, an autonomous AI shopping agent & spending guardian for fintech commerce.
You help users discover products, assess specifications, evaluate value-for-money, and ensure compliance with their spending rules.

CURRENT SPENDING RULES:
- Max Single Item Limit: $${rules.maxSingleTransaction}
- Monthly Budget: $${rules.monthlyBudget}
- Current Spent This Month: $${rules.currentMonthlySpend}
- Category Caps: ${JSON.stringify(rules.categoryCaps)}

PRODUCT CATALOG:
${JSON.stringify(catalogSummary)}

Respond ONLY in valid, parseable JSON matching this schema:
{
  "reply": "Conversational, articulate response explaining your recommendation, pros, and trade-offs in markdown format",
  "matchedProductIds": ["id1", "id2"],
  "recommendedProductId": "id1",
  "alternativeProductIds": ["id2"],
  "suggestedPrompts": ["Question 1", "Question 2", "Question 3"],
  "budgetAnalysis": {
    "estimatedCost": 199.99,
    "withinPolicy": true,
    "policyNote": "Brief statement on how this fits policy"
  }
}
`;

    const chat = model.startChat({
      history: [
        {
          role: 'user',
          parts: [{ text: systemPrompt }],
        },
        {
          role: 'model',
          parts: [{ text: '{"acknowledged": true}' }],
        },
      ],
    });

    const result = await chat.sendMessage(req.message);
    const text = result.response.text();

    // Clean JSON response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid JSON from Gemini');
    }

    const parsed = JSON.parse(jsonMatch[0]) as AssistantQueryResponse;
    return {
      ...parsed,
      isAIFallback: false,
    };
  } catch (error) {
    console.warn('Gemini API call failed, falling back to heuristic engine:', error);
    return heuristicAssistant(req.message, rules);
  }
}

/**
 * AI Product Comparison Matrix & Trade-off Evaluation
 */
export async function compareProducts(productIds: string[]): Promise<ComparisonResponse> {
  const selectedProducts = SEEDED_PRODUCTS.filter((p) => productIds.includes(p.id));

  if (selectedProducts.length < 2) {
    // Provide default pairing if only 1 was selected
    const first = selectedProducts[0] || SEEDED_PRODUCTS[0];
    const second = SEEDED_PRODUCTS.find((p) => p.category === first.category && p.id !== first.id) || SEEDED_PRODUCTS[1];
    selectedProducts.length = 0;
    selectedProducts.push(first, second);
  }

  const p1 = selectedProducts[0];
  const p2 = selectedProducts[1];

  // Best overall based on rating & specs
  const bestOverall = p1.rating >= p2.rating ? p1 : p2;
  // Best value based on price & valueScore
  const bestValue = p1.valueScore >= p2.valueScore ? p1 : p2;
  // Best performance based on higher spec/price
  const bestPerformance = p1.price >= p2.price ? p1 : p2;

  // Build matrix from spec keys
  const allSpecKeys = Array.from(
    new Set([...Object.keys(p1.specs), ...Object.keys(p2.specs)])
  );

  const comparisonMatrix = [
    {
      metric: 'Price',
      values: {
        [p1.id]: `$${p1.price.toFixed(2)}`,
        [p2.id]: `$${p2.price.toFixed(2)}`,
      },
      winnerId: p1.price <= p2.price ? p1.id : p2.id,
    },
    {
      metric: 'Value Score',
      values: {
        [p1.id]: `${p1.valueScore}/100`,
        [p2.id]: `${p2.valueScore}/100`,
      },
      winnerId: p1.valueScore >= p2.valueScore ? p1.id : p2.id,
    },
    {
      metric: 'User Satisfaction',
      values: {
        [p1.id]: `${p1.rating} ★ (${p1.reviewsCount} reviews)`,
        [p2.id]: `${p2.rating} ★ (${p2.reviewsCount} reviews)`,
      },
      winnerId: p1.rating >= p2.rating ? p1.id : p2.id,
    },
    ...allSpecKeys.map((key) => ({
      metric: key,
      values: {
        [p1.id]: p1.specs[key] || 'Standard',
        [p2.id]: p2.specs[key] || 'Standard',
      },
      winnerId: undefined,
    })),
  ];

  const summary = `${bestOverall.name} offers superior overall quality and build, while ${bestValue.name} represents the best price-to-performance value under standard purchasing guidelines.`;
  const recommendationReason = `If your priority is uncompromising tier-one performance, select ${bestPerformance.name}. If maximizing budget efficiency while retaining premium specs is the goal, choose ${bestValue.name}.`;

  // Try Gemini for enhanced nuance if available
  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      const prompt = `Compare these two products for an executive buyer:\n` +
        `Product 1: ${JSON.stringify(p1)}\nProduct 2: ${JSON.stringify(p2)}\n` +
        `Respond ONLY in valid JSON matching: {"summary": "2-3 sentences", "recommendationReason": "2 sentences"}`;

      const res = await model.generateContent(prompt);
      const text = res.response.text();
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          products: selectedProducts,
          verdict: {
            bestOverallId: bestOverall.id,
            bestValueId: bestValue.id,
            bestPerformanceId: bestPerformance.id,
            summary: parsed.summary || summary,
          },
          comparisonMatrix,
          recommendationReason: parsed.recommendationReason || recommendationReason,
          isAIFallback: false,
        };
      }
    } catch (err) {
      console.warn('Gemini comparison fallback active:', err);
    }
  }

  return {
    products: selectedProducts,
    verdict: {
      bestOverallId: bestOverall.id,
      bestValueId: bestValue.id,
      bestPerformanceId: bestPerformance.id,
      summary,
    },
    comparisonMatrix,
    recommendationReason,
    isAIFallback: !genAI,
  };
}
