import { 
  Product, 
  ProductCategory, 
  SpendingRules, 
  RuleEvaluationResult, 
  CartItem, 
  OrderReceipt, 
  AssistantQueryResponse, 
  ComparisonResponse, 
  PayPalConfig 
} from '../types';

const API_BASE = '/api';

export async function fetchProducts(params?: {
  category?: ProductCategory | 'All';
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
}): Promise<{ products: Product[]; total: number; categories: ProductCategory[] }> {
  const query = new URLSearchParams();
  if (params?.category && params.category !== 'All') query.append('category', params.category);
  if (params?.search) query.append('search', params.search);
  if (params?.minPrice !== undefined) query.append('minPrice', params.minPrice.toString());
  if (params?.maxPrice !== undefined) query.append('maxPrice', params.maxPrice.toString());
  if (params?.sort) query.append('sort', params.sort);

  const res = await fetch(`${API_BASE}/products?${query.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function fetchProduct(id: string): Promise<{ product: Product }> {
  const res = await fetch(`${API_BASE}/products/${id}`);
  if (!res.ok) throw new Error('Failed to fetch product');
  return res.json();
}

export async function fetchPayPalConfig(): Promise<PayPalConfig> {
  const res = await fetch(`${API_BASE}/paypal/config`);
  if (!res.ok) throw new Error('Failed to fetch PayPal configuration');
  return res.json();
}

export async function createPayPalOrder(payload: {
  items: { name: string; quantity: number; price: number }[];
  subtotal: number;
  tax: number;
  total: number;
  currency?: string;
}): Promise<any> {
  const res = await fetch(`${API_BASE}/paypal/create-order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to create PayPal order');
  }
  return res.json();
}

export async function capturePayPalPayment(payload: {
  orderId: string;
  cartItems: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  justification?: string;
}): Promise<{ success: boolean; order: OrderReceipt; rawCapture: any }> {
  const res = await fetch(`${API_BASE}/paypal/capture-order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to capture PayPal payment');
  }
  return res.json();
}

export async function queryAssistant(payload: {
  message: string;
  history?: { role: 'user' | 'assistant'; content: string }[];
  currentCart?: CartItem[];
}): Promise<AssistantQueryResponse> {
  const res = await fetch(`${API_BASE}/ai/assistant`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to query AI assistant');
  return res.json();
}

export async function compareProducts(productIds: string[]): Promise<ComparisonResponse> {
  const res = await fetch(`${API_BASE}/ai/compare`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productIds }),
  });
  if (!res.ok) throw new Error('Failed to compare products');
  return res.json();
}

export async function evaluateCart(items: CartItem[], total: number): Promise<RuleEvaluationResult> {
  const res = await fetch(`${API_BASE}/ai/evaluate-cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items, total }),
  });
  if (!res.ok) throw new Error('Failed to evaluate cart against rules');
  return res.json();
}

export async function fetchSpendingRules(): Promise<SpendingRules> {
  const res = await fetch(`${API_BASE}/rules`);
  if (!res.ok) throw new Error('Failed to fetch spending rules');
  const data = await res.json();
  return data.rules;
}

export async function updateSpendingRules(rules: Partial<SpendingRules>): Promise<SpendingRules> {
  const res = await fetch(`${API_BASE}/rules`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(rules),
  });
  if (!res.ok) throw new Error('Failed to update spending rules');
  const data = await res.json();
  return data.rules;
}

export async function fetchOrders(): Promise<{ orders: OrderReceipt[]; count: number; totalVolume: number }> {
  const res = await fetch(`${API_BASE}/orders`);
  if (!res.ok) throw new Error('Failed to fetch orders');
  return res.json();
}

export async function fetchOrder(id: string): Promise<{ order: OrderReceipt }> {
  const res = await fetch(`${API_BASE}/orders/${id}`);
  if (!res.ok) throw new Error('Failed to fetch order details');
  return res.json();
}
