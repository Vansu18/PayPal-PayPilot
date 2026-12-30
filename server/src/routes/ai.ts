import { Router, Request, Response } from 'express';
import { 
  queryShoppingAssistant, 
  compareProducts, 
  isGeminiConfigured 
} from '../services/gemini.js';
import { evaluateSpendRules } from '../services/rulesEngine.js';
import { CartItem } from '../types.js';

const router = Router();

// AI Status
router.get('/status', (_req: Request, res: Response) => {
  const configured = isGeminiConfigured();
  res.json({
    isGeminiActive: configured,
    model: configured ? 'gemini-1.5-flash' : 'PayPilot Autonomous Heuristic Reasoner',
    mode: configured ? 'Live Gemini Engine' : 'Heuristic Rule-Based Intelligence',
  });
});

// Conversational Shopping Assistant
router.post('/assistant', async (req: Request, res: Response) => {
  try {
    const { message, history, currentCart } = req.body;
    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message string is required.' });
      return;
    }

    const response = await queryShoppingAssistant({
      message,
      history,
      currentCart,
    });

    res.json(response);
  } catch (error: any) {
    console.error('Error in AI assistant endpoint:', error);
    res.status(500).json({ error: error.message || 'AI assistant failed' });
  }
});

// Product Comparison Matrix
router.post('/compare', async (req: Request, res: Response) => {
  try {
    const { productIds } = req.body;
    if (!productIds || !Array.isArray(productIds) || productIds.length === 0) {
      res.status(400).json({ error: 'productIds array is required.' });
      return;
    }

    const comparison = await compareProducts(productIds);
    res.json(comparison);
  } catch (error: any) {
    console.error('Error in AI compare endpoint:', error);
    res.status(500).json({ error: error.message || 'Comparison failed' });
  }
});

// Evaluate Cart against spending rules & generate AI justification
router.post('/evaluate-cart', (req: Request, res: Response) => {
  try {
    const { items, total } = req.body;
    const cartItems: CartItem[] = items || [];
    const numTotal = parseFloat(total || '0');

    const result = evaluateSpendRules(cartItems, numTotal);
    res.json(result);
  } catch (error: any) {
    console.error('Error in AI evaluate-cart endpoint:', error);
    res.status(500).json({ error: error.message || 'Evaluation failed' });
  }
});

export default router;
