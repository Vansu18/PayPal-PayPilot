import { Router, Request, Response } from 'express';
import { getSpendingRules, updateSpendingRules, evaluateSpendRules } from '../services/rulesEngine.js';

const router = Router();

// GET current spending limits & budget allocations
router.get('/', (_req: Request, res: Response) => {
  res.json({ rules: getSpendingRules() });
});

// UPDATE spending limits & policy configurations
router.put('/', (req: Request, res: Response) => {
  try {
    const updated = updateSpendingRules(req.body);
    res.json({ success: true, rules: updated });
  } catch (error: any) {
    res.status(400).json({ error: error.message || 'Failed to update rules' });
  }
});

// EVALUATE arbitrary cart/spend against current rules
router.post('/evaluate', (req: Request, res: Response) => {
  try {
    const { items, total } = req.body;
    const result = evaluateSpendRules(items || [], parseFloat(total || '0'));
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message || 'Evaluation failed' });
  }
});

export default router;
