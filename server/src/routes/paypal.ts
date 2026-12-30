import { Router, Request, Response } from 'express';
import { 
  createPayPalOrder, 
  capturePayPalPayment, 
  isPayPalConfigured, 
  getPayPalClientId 
} from '../services/paypal.js';
import { evaluateSpendRules, recordApprovedSpend } from '../services/rulesEngine.js';
import { saveOrder } from '../services/ordersStore.js';
import { CartItem, OrderReceipt } from '../types.js';

const router = Router();

// GET client configuration & sandbox status
router.get('/config', (_req: Request, res: Response) => {
  const configured = isPayPalConfigured();
  res.json({
    clientId: getPayPalClientId(),
    currency: 'USD',
    isSandbox: true,
    isConfigured: configured,
    isDemoMode: !configured,
    notice: configured 
      ? 'Connected to live PayPal Sandbox REST API.' 
      : 'Demo Sandbox Active. Set PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET in server/.env for live PayPal Sandbox transactions.',
  });
});

// POST create PayPal order
router.post('/create-order', async (req: Request, res: Response) => {
  try {
    const { items, subtotal, tax, total, currency = 'USD' } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      res.status(400).json({ error: 'Order must contain at least one item.' });
      return;
    }

    if (!total || isNaN(parseFloat(total))) {
      res.status(400).json({ error: 'Invalid total amount.' });
      return;
    }

    const formattedItems = items.map((i: { name: string; quantity: number; price: number }) => ({
      name: i.name,
      quantity: (i.quantity || 1).toString(),
      unit_amount: {
        currency_code: currency,
        value: Number(i.price).toFixed(2),
      },
    }));

    const order = await createPayPalOrder({
      items: formattedItems,
      subtotal: parseFloat(subtotal || total).toFixed(2),
      tax: tax ? parseFloat(tax).toFixed(2) : '0.00',
      total: parseFloat(total).toFixed(2),
      currency,
    });

    res.json(order);
  } catch (error: any) {
    console.error('Error creating PayPal order:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to create PayPal order',
      details: error.toString() 
    });
  }
});

// POST capture PayPal payment
router.post('/capture-order', async (req: Request, res: Response) => {
  try {
    const { orderId, cartItems, subtotal, tax, total, justification } = req.body;

    if (!orderId) {
      res.status(400).json({ error: 'orderId is required.' });
      return;
    }

    const captureResult = await capturePayPalPayment(orderId);

    // Run rules engine to seal audit compliance
    const itemsList: CartItem[] = cartItems || [];
    const numTotal = parseFloat(total || '0');
    const ruleEvaluation = evaluateSpendRules(itemsList, numTotal);

    // Extract payer details from capture
    const payer = captureResult.payer || {};
    const payerName = payer.name 
      ? `${payer.name.given_name || ''} ${payer.name.surname || ''}`.trim() 
      : 'PayPal Sandbox Verified Buyer';
    const payerEmail = payer.email_address || 'buyer.sandbox@paypilot.internal';
    const captureId = captureResult.purchase_units?.[0]?.payments?.captures?.[0]?.id || `CAP-${Date.now().toString(36).toUpperCase()}`;

    // Record spending update
    recordApprovedSpend(itemsList, numTotal);

    const savedOrder: OrderReceipt = {
      orderId: `ORD-${Date.now().toString(36).toUpperCase()}`,
      paypalOrderId: orderId,
      paypalCaptureId: captureId,
      status: 'COMPLETED',
      items: itemsList,
      subtotal: parseFloat(subtotal || total),
      tax: parseFloat(tax || '0'),
      shipping: 0.00,
      total: numTotal,
      currency: 'USD',
      createdAt: new Date().toISOString(),
      payer: {
        name: payerName,
        email: payerEmail,
        payerId: payer.payer_id || 'SANDBOX-PAYER-OK',
      },
      ruleEvaluation,
      aiJustificationSummary: justification || ruleEvaluation.aiReasoning,
      isSandbox: true,
      isDemoMode: captureResult.isDemoMode || !isPayPalConfigured(),
    };

    saveOrder(savedOrder);

    res.json({
      success: true,
      order: savedOrder,
      rawCapture: captureResult,
    });
  } catch (error: any) {
    console.error('Error capturing PayPal payment:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to capture PayPal payment',
      details: error.toString() 
    });
  }
});

export default router;
