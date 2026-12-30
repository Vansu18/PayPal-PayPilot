export type ProductCategory = 
  | 'Developer Gear'
  | 'Audio & Sound'
  | 'Ergonomics'
  | 'Smart Productivity';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  summary: string;
  description: string;
  specs: Record<string, string>;
  tags: string[];
  pros: string[];
  cons: string[];
  inStock: boolean;
  stockCount: number;
  isFeatured?: boolean;
  valueScore: number; // 1-100 value-for-money metric
}

export interface SpendingRules {
  maxSingleTransaction: number;
  monthlyBudget: number;
  currentMonthlySpend: number;
  categoryCaps: Record<ProductCategory, number>;
  categoryCurrentSpend: Record<ProductCategory, number>;
  requireApprovalAbove: number;
  strictPolicyMode: boolean; // if true, transactions exceeding budget are blocked outright
}

export interface RuleEvaluationResult {
  compliant: boolean;
  requiresExplicitApproval: boolean;
  riskScore: number; // 0 (safest) - 100 (high risk)
  violations: string[];
  warnings: string[];
  passedChecks: string[];
  aiReasoning: string;
  categoryBreakdown: {
    category: ProductCategory;
    currentSpend: number;
    newSpend: number;
    cap: number;
    willExceed: boolean;
  }[];
  projectedMonthlySpend: number;
  monthlyBudget: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderReceipt {
  orderId: string;
  paypalOrderId: string;
  paypalCaptureId?: string;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  currency: string;
  createdAt: string;
  payer: {
    name?: string;
    email?: string;
    payerId?: string;
  };
  ruleEvaluation: RuleEvaluationResult;
  aiJustificationSummary: string;
  isSandbox: boolean;
  isDemoMode: boolean;
}

export interface AssistantQueryRequest {
  message: string;
  history?: { role: 'user' | 'assistant'; content: string }[];
  currentCart?: CartItem[];
}

export interface AssistantQueryResponse {
  reply: string;
  matchedProductIds: string[];
  recommendedProductId?: string;
  alternativeProductIds?: string[];
  suggestedPrompts: string[];
  budgetAnalysis?: {
    estimatedCost: number;
    withinPolicy: boolean;
    policyNote: string;
  };
  isAIFallback: boolean;
}

export interface ComparisonRequest {
  productIds: string[];
}

export interface ComparisonResponse {
  products: Product[];
  verdict: {
    bestOverallId: string;
    bestValueId: string;
    bestPerformanceId: string;
    summary: string;
  };
  comparisonMatrix: {
    metric: string;
    values: Record<string, string>;
    winnerId?: string;
  }[];
  recommendationReason: string;
  isAIFallback: boolean;
}
