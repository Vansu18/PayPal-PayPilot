import { SpendingRules, RuleEvaluationResult, CartItem, ProductCategory } from '../types.js';

let currentRules: SpendingRules = {
  maxSingleTransaction: 500.00,
  monthlyBudget: 2500.00,
  currentMonthlySpend: 1120.00,
  requireApprovalAbove: 200.00,
  strictPolicyMode: false,
  categoryCaps: {
    'Developer Gear': 1000.00,
    'Audio & Sound': 600.00,
    'Ergonomics': 800.00,
    'Smart Productivity': 500.00,
  },
  categoryCurrentSpend: {
    'Developer Gear': 499.98,
    'Audio & Sound': 249.99,
    'Ergonomics': 189.99,
    'Smart Productivity': 180.04,
  },
};

export function getSpendingRules(): SpendingRules {
  return { ...currentRules };
}

export function updateSpendingRules(newRules: Partial<SpendingRules>): SpendingRules {
  currentRules = {
    ...currentRules,
    ...newRules,
    categoryCaps: {
      ...currentRules.categoryCaps,
      ...(newRules.categoryCaps || {}),
    },
    categoryCurrentSpend: {
      ...currentRules.categoryCurrentSpend,
      ...(newRules.categoryCurrentSpend || {}),
    },
  };
  return getSpendingRules();
}

export function recordApprovedSpend(items: CartItem[], total: number) {
  currentRules.currentMonthlySpend += total;
  for (const item of items) {
    const cat = item.product.category;
    if (currentRules.categoryCurrentSpend[cat] !== undefined) {
      currentRules.categoryCurrentSpend[cat] += item.product.price * item.quantity;
    }
  }
}

export function evaluateSpendRules(items: CartItem[], total: number): RuleEvaluationResult {
  const violations: string[] = [];
  const warnings: string[] = [];
  const passedChecks: string[] = [];
  let riskScore = 10; // baseline safe score

  // 1. Single Transaction Limit Check
  if (total > currentRules.maxSingleTransaction) {
    const diff = (total - currentRules.maxSingleTransaction).toFixed(2);
    if (currentRules.strictPolicyMode) {
      violations.push(`Total $${total.toFixed(2)} exceeds maximum single transaction limit of $${currentRules.maxSingleTransaction.toFixed(2)} by $${diff}.`);
      riskScore += 45;
    } else {
      warnings.push(`Transaction of $${total.toFixed(2)} exceeds standard limit ($${currentRules.maxSingleTransaction.toFixed(2)}) by $${diff} and requires explicit authorization.`);
      riskScore += 30;
    }
  } else {
    passedChecks.push(`Single transaction total ($${total.toFixed(2)}) is within the $${currentRules.maxSingleTransaction.toFixed(2)} ceiling.`);
  }

  // 2. Monthly Budget Cap Check
  const projectedMonthlySpend = currentRules.currentMonthlySpend + total;
  if (projectedMonthlySpend > currentRules.monthlyBudget) {
    const overage = (projectedMonthlySpend - currentRules.monthlyBudget).toFixed(2);
    if (currentRules.strictPolicyMode) {
      violations.push(`Projected monthly spend $${projectedMonthlySpend.toFixed(2)} exceeds monthly ceiling $${currentRules.monthlyBudget.toFixed(2)} by $${overage}.`);
      riskScore += 50;
    } else {
      warnings.push(`Projected monthly spend will reach $${projectedMonthlySpend.toFixed(2)}, which exceeds the monthly target of $${currentRules.monthlyBudget.toFixed(2)}.`);
      riskScore += 35;
    }
  } else {
    const remaining = (currentRules.monthlyBudget - projectedMonthlySpend).toFixed(2);
    passedChecks.push(`Projected monthly spend ($${projectedMonthlySpend.toFixed(2)}) remains healthy with $${remaining} buffer remaining.`);
  }

  // 3. Category Spend Breakdown & Cap Checks
  const categoryTotals: Record<ProductCategory, number> = {
    'Developer Gear': 0,
    'Audio & Sound': 0,
    'Ergonomics': 0,
    'Smart Productivity': 0,
  };

  for (const item of items) {
    categoryTotals[item.product.category] = (categoryTotals[item.product.category] || 0) + (item.product.price * item.quantity);
  }

  const categoryBreakdown = (Object.keys(currentRules.categoryCaps) as ProductCategory[]).map((cat) => {
    const current = currentRules.categoryCurrentSpend[cat] || 0;
    const added = categoryTotals[cat] || 0;
    const projected = current + added;
    const cap = currentRules.categoryCaps[cat] || 0;
    const willExceed = projected > cap;

    if (added > 0) {
      if (willExceed) {
        warnings.push(`${cat} allocation of $${projected.toFixed(2)} exceeds the $${cap.toFixed(2)} category cap.`);
        riskScore += 15;
      } else {
        passedChecks.push(`${cat} total ($${projected.toFixed(2)}) remains within $${cap.toFixed(2)} cap.`);
      }
    }

    return {
      category: cat,
      currentSpend: current,
      newSpend: projected,
      cap,
      willExceed,
    };
  });

  // 4. Out of stock / inventory verification
  for (const item of items) {
    if (!item.product.inStock || item.product.stockCount < item.quantity) {
      violations.push(`Item "${item.product.name}" has insufficient stock (${item.product.stockCount} available, requested ${item.quantity}).`);
      riskScore += 40;
    }
  }

  // 5. Explicit Approval Threshold
  const requiresExplicitApproval = total >= currentRules.requireApprovalAbove || warnings.length > 0;
  if (requiresExplicitApproval) {
    riskScore = Math.max(riskScore, 40);
  }

  riskScore = Math.min(100, Math.max(5, riskScore));
  const compliant = violations.length === 0;

  // AI Reasoning summary
  let aiReasoning = '';
  if (!compliant) {
    aiReasoning = `Purchase flagged: ${violations.join(' ')} Transaction requires budget adjustment or override.`;
  } else if (warnings.length > 0) {
    aiReasoning = `Caution: Order is acceptable with explicit authorization. Notes: ${warnings.join(' ')}`;
  } else {
    aiReasoning = `Optimal purchase profile: All items are within budget, category ceilings, and value metrics. Risk score: ${riskScore}/100.`;
  }

  return {
    compliant,
    requiresExplicitApproval,
    riskScore,
    violations,
    warnings,
    passedChecks,
    aiReasoning,
    categoryBreakdown,
    projectedMonthlySpend,
    monthlyBudget: currentRules.monthlyBudget,
  };
}
