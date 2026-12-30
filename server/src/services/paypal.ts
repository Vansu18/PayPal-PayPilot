import dotenv from 'dotenv';
dotenv.config();

const PAYPAL_API_BASE = process.env.PAYPAL_API_BASE || 'https://api-m.sandbox.paypal.com';
const PAYPAL_CLIENT_ID = process.env.PAYPAL_CLIENT_ID || '';
const PAYPAL_CLIENT_SECRET = process.env.PAYPAL_CLIENT_SECRET || '';

// Detect if we have real configured sandbox credentials
export function isPayPalConfigured(): boolean {
  return (
    !!PAYPAL_CLIENT_ID &&
    !!PAYPAL_CLIENT_SECRET &&
    PAYPAL_CLIENT_ID !== 'your_paypal_sandbox_client_id_here' &&
    PAYPAL_CLIENT_SECRET !== 'your_paypal_sandbox_secret_here' &&
    !PAYPAL_CLIENT_ID.startsWith('demo_')
  );
}

export function getPayPalClientId(): string {
  if (isPayPalConfigured()) {
    return PAYPAL_CLIENT_ID;
  }
  // If not configured, provide a clearly identifiable demo client ID for UI inspection
  return 'demo-paypilot-sandbox-client-id';
}

/**
 * Generates an OAuth 2.0 access token using client credentials from PayPal Sandbox
 */
async function getPayPalAccessToken(): Promise<string> {
  if (!isPayPalConfigured()) {
    throw new Error('PayPal credentials not configured.');
  }

  const auth = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`).toString('base64');
  
  const response = await fetch(`${PAYPAL_API_BASE}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`PayPal OAuth authentication failed (${response.status}): ${errorText}`);
  }

  const data = (await response.json()) as { access_token: string; expires_in: number };
  return data.access_token;
}

export interface CreateOrderParams {
  items: {
    name: string;
    description?: string;
    quantity: string;
    unit_amount: {
      currency_code: string;
      value: string;
    };
  }[];
  currency?: string;
  subtotal: string;
  tax?: string;
  total: string;
}

/**
 * Creates an order via PayPal Orders REST API (v2/checkout/orders)
 */
export async function createPayPalOrder(params: CreateOrderParams) {
  const currency = params.currency || 'USD';

  if (!isPayPalConfigured()) {
    // Demo Mode: generate realistic demo order structure
    const demoOrderId = `DEMO-ORDER-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    return {
      id: demoOrderId,
      status: 'CREATED',
      isDemoMode: true,
      links: [
        {
          href: `https://www.sandbox.paypal.com/checkoutnow?token=${demoOrderId}`,
          rel: 'approve',
          method: 'GET',
        },
      ],
    };
  }

  const accessToken = await getPayPalAccessToken();

  const payload = {
    intent: 'CAPTURE',
    purchase_units: [
      {
        reference_id: `PAYPILOT-REF-${Date.now()}`,
        description: 'PayPilot AI Authorized Purchase',
        amount: {
          currency_code: currency,
          value: params.total,
          breakdown: {
            item_total: {
              currency_code: currency,
              value: params.subtotal,
            },
            ...(params.tax && parseFloat(params.tax) > 0
              ? { tax_total: { currency_code: currency, value: params.tax } }
              : {}),
          },
        },
        items: params.items.map((i) => ({
          name: i.name.slice(0, 120),
          quantity: i.quantity,
          unit_amount: {
            currency_code: currency,
            value: i.unit_amount.value,
          },
        })),
      },
    ],
    application_context: {
      brand_name: 'PayPilot Intelligent Commerce',
      landing_page: 'NO_PREFERENCE',
      user_action: 'PAY_NOW',
      return_url: 'http://localhost:3000/orders',
      cancel_url: 'http://localhost:3000/cart',
    },
  };

  const response = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation',
    },
    body: JSON.stringify(payload),
  });

  const responseData: any = await response.json();

  if (!response.ok) {
    throw new Error(
      `PayPal Order creation failed (${response.status}): ${JSON.stringify(responseData)}`
    );
  }

  return {
    ...responseData,
    isDemoMode: false,
  };
}

/**
 * Captures payment for an approved order via PayPal Orders REST API (v2/checkout/orders/{id}/capture)
 */
export async function capturePayPalPayment(orderId: string) {
  if (!isPayPalConfigured() || orderId.startsWith('DEMO-ORDER-')) {
    // Demo Mode capture
    const demoCaptureId = `DEMO-CAPTURE-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    return {
      id: orderId,
      status: 'COMPLETED',
      isDemoMode: true,
      purchase_units: [
        {
          payments: {
            captures: [
              {
                id: demoCaptureId,
                status: 'COMPLETED',
                amount: { currency_code: 'USD', value: '0.00' },
                create_time: new Date().toISOString(),
              },
            ],
          },
        },
      ],
      payer: {
        name: { given_name: 'Alex', surname: 'Mercer (Demo)' },
        email_address: 'alex.buyer@paypilot.internal',
        payer_id: 'DEMO-PAYER-99X',
      },
    };
  }

  const accessToken = await getPayPalAccessToken();

  const response = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders/${orderId}/capture`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation',
    },
  });

  const responseData: any = await response.json();

  if (!response.ok) {
    throw new Error(
      `PayPal Payment capture failed (${response.status}): ${JSON.stringify(responseData)}`
    );
  }

  return {
    ...responseData,
    isDemoMode: false,
  };
}
