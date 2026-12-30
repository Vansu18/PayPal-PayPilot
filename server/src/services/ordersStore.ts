import { OrderReceipt } from '../types.js';
import { SEEDED_PRODUCTS } from '../data/products.js';

const initialOrders: OrderReceipt[] = [
  {
    orderId: 'ORD-9824-PP',
    paypalOrderId: '8X921048AM739210L',
    paypalCaptureId: '4NW9102837261901',
    status: 'COMPLETED',
    items: [
      {
        product: SEEDED_PRODUCTS[2], // Logitech MX Master 3S ($99.99)
        quantity: 1,
      },
      {
        product: SEEDED_PRODUCTS[10], // YubiKey 5C NFC ($110.00)
        quantity: 1,
      },
    ],
    subtotal: 209.99,
    tax: 16.80,
    shipping: 0.00,
    total: 226.79,
    currency: 'USD',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(), // 3 days ago
    payer: {
      name: 'Vansh Sharma',
      email: 'vansh.developer@paypilot.internal',
      payerId: 'US-PAYER-9921',
    },
    ruleEvaluation: {
      compliant: true,
      requiresExplicitApproval: true,
      riskScore: 18,
      violations: [],
      warnings: [],
      passedChecks: [
        'Single transaction total ($226.79) is within the $500.00 ceiling.',
        'Developer Gear and Smart Productivity caps respected.',
      ],
      aiReasoning: 'Optimal peripheral package. All devices adhere to workplace productivity guidelines and cryptographic security protocols.',
      categoryBreakdown: [],
      projectedMonthlySpend: 1120.00,
      monthlyBudget: 2500.00,
    },
    aiJustificationSummary: 'Pre-approved corporate developer kit: ergonomic mouse for wrist strain prevention and hardware FIDO2 key for zero-trust security authentication.',
    isSandbox: true,
    isDemoMode: false,
  },
  {
    orderId: 'ORD-8711-PP',
    paypalOrderId: '7Y419203KP102844B',
    paypalCaptureId: '1MD8294018274012',
    status: 'COMPLETED',
    items: [
      {
        product: SEEDED_PRODUCTS[4], // Sony WH-1000XM5 ($349.99)
        quantity: 1,
      },
    ],
    subtotal: 349.99,
    tax: 28.00,
    shipping: 0.00,
    total: 377.99,
    currency: 'USD',
    createdAt: new Date(Date.now() - 86400000 * 9).toISOString(), // 9 days ago
    payer: {
      name: 'Vansh Sharma',
      email: 'vansh.developer@paypilot.internal',
      payerId: 'US-PAYER-9921',
    },
    ruleEvaluation: {
      compliant: true,
      requiresExplicitApproval: true,
      riskScore: 28,
      violations: [],
      warnings: [
        'Transaction of $377.99 exceeds standard auto-approval limit ($200.00) and required explicit user confirmation.',
      ],
      passedChecks: [
        'Audio & Sound category budget within $600.00 allowance.',
      ],
      aiReasoning: 'Approved noise-cancellation equipment for deep engineering focus in collaborative workplace.',
      categoryBreakdown: [],
      projectedMonthlySpend: 893.21,
      monthlyBudget: 2500.00,
    },
    aiJustificationSummary: 'High-attenuation ANC headphones to eliminate office noise distraction during architecture sprints.',
    isSandbox: true,
    isDemoMode: false,
  },
];

let orders: OrderReceipt[] = [...initialOrders];

export function getOrders(): OrderReceipt[] {
  return [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getOrderById(id: string): OrderReceipt | undefined {
  return orders.find((o) => o.orderId === id || o.paypalOrderId === id);
}

export function saveOrder(order: OrderReceipt): OrderReceipt {
  // Prepend to list
  orders = [order, ...orders];
  return order;
}
