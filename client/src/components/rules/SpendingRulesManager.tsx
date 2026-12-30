import React, { useState } from 'react';
import { 
  ShieldCheck, 
  SlidersHorizontal, 
  DollarSign, 
  CheckCircle2, 
  AlertTriangle, 
  Save, 
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { updateSpendingRules } from '../../services/api';
import { SpendingRules, ProductCategory } from '../../types';

export const SpendingRulesManager: React.FC = () => {
  const { spendingRules, refreshSpendingRules, showNotification } = useApp();

  const [rules, setRules] = useState<SpendingRules | null>(spendingRules);
  const [saving, setSaving] = useState<boolean>(false);

  // Spend Simulator State
  const [simAmount, setSimAmount] = useState<number>(350);
  const [simCategory, setSimCategory] = useState<ProductCategory>('Audio & Sound');
  const [simResult, setSimResult] = useState<{
    status: 'pass' | 'warning' | 'violation';
    message: string;
  } | null>(null);

  React.useEffect(() => {
    if (spendingRules) {
      setRules(spendingRules);
    }
  }, [spendingRules]);

  if (!rules) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center">
        <div className="w-6 h-6 border-2 border-[#003087] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-xs font-mono text-[#536782]">Loading spending rules...</p>
      </div>
    );
  }

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateSpendingRules(rules);
      await refreshSpendingRules();
      showNotification('Spending rules updated successfully', 'success');
    } catch (err: any) {
      console.error('Failed to save rules:', err);
      showNotification('Failed to save rules: ' + err.message, 'warning');
    } finally {
      setSaving(false);
    }
  };

  const handleSimulate = () => {
    const singleLimit = rules.maxSingleTransaction;
    const catCap = rules.categoryCaps[simCategory] || 500;
    const currentCatSpend = rules.categoryCurrentSpend[simCategory] || 0;
    const newCatSpend = currentCatSpend + simAmount;
    const newTotalMonth = rules.currentMonthlySpend + simAmount;

    if (rules.strictPolicyMode && (simAmount > singleLimit || newTotalMonth > rules.monthlyBudget)) {
      setSimResult({
        status: 'violation',
        message: `BLOCKED (Strict Mode): Exceeds limits. Single limit: $${singleLimit}. Transaction of $${simAmount} would be automatically rejected.`,
      });
      return;
    }

    if (simAmount > singleLimit) {
      setSimResult({
        status: 'warning',
        message: `REQUIRES EXPLICIT APPROVAL: Single item ($${simAmount}) exceeds the $${singleLimit} ceiling by $${(simAmount - singleLimit).toFixed(2)}.`,
      });
      return;
    }

    if (newCatSpend > catCap) {
      setSimResult({
        status: 'warning',
        message: `CATEGORY WARNING: ${simCategory} spend ($${newCatSpend.toFixed(2)}) would exceed the $${catCap} cap.`,
      });
      return;
    }

    setSimResult({
      status: 'pass',
      message: `FULLY COMPLIANT: Transaction of $${simAmount} within $${singleLimit} single ceiling and monthly budget margin.`,
    });
  };

  const currentSpend = rules.currentMonthlySpend;
  const monthlyCap = rules.monthlyBudget;
  const monthPercent = Math.min(100, Math.round((currentSpend / monthlyCap) * 100));

  return (
    <div className="max-w-5xl mx-auto px-6 lg:px-10 py-8 space-y-8">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DFE7F1]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#003087] font-semibold">
              Corporate & Personal Policy Control
            </span>
            <span className="text-xs text-[#DFE7F1]">•</span>
            <span className="text-[11px] font-mono text-[#536782]">
              Rule Engine v2.4
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#092C65] tracking-tight">
            Spending Rules & Policy Engine
          </h1>
          <p className="text-xs text-[#536782] mt-1">
            Configure hard caps, category allocations, and approval thresholds enforced autonomously before PayPal checkout.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="self-start sm:self-auto flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#003087] hover:bg-[#092C65] disabled:opacity-50 text-white font-semibold text-xs shadow-sm transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving Changes...' : 'Save Policy Rules'}</span>
        </button>
      </div>

      {/* Monthly Budget Velocity Card */}
      <div className="p-6 rounded-3xl bg-white border border-[#DFE7F1] shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <span className="text-[11px] font-mono uppercase text-[#7E92AB] block mb-1">
              Current Billing Cycle Velocity
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold font-mono text-[#092C65]">
                ${currentSpend.toFixed(2)}
              </span>
              <span className="text-sm font-mono text-[#7E92AB]">
                / ${monthlyCap.toFixed(2)} monthly budget
              </span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs font-mono font-bold text-[#0D7856]">
              ${(monthlyCap - currentSpend).toFixed(2)} Remaining
            </span>
            <p className="text-[11px] text-[#536782]">
              {monthPercent}% utilized
            </p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2.5 bg-[#F4F7FD] rounded-full overflow-hidden border border-[#DFE7F1]">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              monthPercent > 90 ? 'bg-[#BE123C]' : monthPercent > 70 ? 'bg-[#B45309]' : 'bg-[#003087]'
            }`}
            style={{ width: `${monthPercent}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Policy Configuration Form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-3xl bg-white border border-[#DFE7F1] shadow-card space-y-5">
            <h2 className="text-sm font-bold text-[#092C65] flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#003087]" />
              <span>Core Purchasing Ceilings</span>
            </h2>

            <div className="space-y-4 text-xs">
              
              {/* Max Single Transaction */}
              <div>
                <div className="flex justify-between font-mono mb-1.5">
                  <span className="text-[#092C65] font-semibold">Max Single Transaction Limit</span>
                  <span className="text-[#003087] font-bold">${rules.maxSingleTransaction}</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="2000"
                  step="50"
                  value={rules.maxSingleTransaction}
                  onChange={(e) =>
                    setRules({ ...rules, maxSingleTransaction: Number(e.target.value) })
                  }
                  className="w-full accent-[#003087] cursor-pointer h-1.5 bg-[#DFE7F1] rounded-lg"
                />
                <span className="text-[10px] text-[#7E92AB] block mt-1">
                  Orders exceeding this ceiling trigger mandatory explicit approval.
                </span>
              </div>

              {/* Monthly Budget Total */}
              <div>
                <div className="flex justify-between font-mono mb-1.5">
                  <span className="text-[#092C65] font-semibold">Monthly Budget Ceiling</span>
                  <span className="text-[#003087] font-bold">${rules.monthlyBudget}</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="10000"
                  step="250"
                  value={rules.monthlyBudget}
                  onChange={(e) =>
                    setRules({ ...rules, monthlyBudget: Number(e.target.value) })
                  }
                  className="w-full accent-[#003087] cursor-pointer h-1.5 bg-[#DFE7F1] rounded-lg"
                />
              </div>

              {/* Approval Threshold */}
              <div>
                <div className="flex justify-between font-mono mb-1.5">
                  <span className="text-[#092C65] font-semibold">Secondary Approval Required Above</span>
                  <span className="text-[#003087] font-bold">${rules.requireApprovalAbove}</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="500"
                  step="25"
                  value={rules.requireApprovalAbove}
                  onChange={(e) =>
                    setRules({ ...rules, requireApprovalAbove: Number(e.target.value) })
                  }
                  className="w-full accent-[#003087] cursor-pointer h-1.5 bg-[#DFE7F1] rounded-lg"
                />
              </div>

              {/* Strict Mode Toggle */}
              <div className="pt-4 border-t border-[#DFE7F1] flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#092C65] block">Strict Enforcement Mode</span>
                  <span className="text-[11px] text-[#536782]">
                    Reject transactions exceeding budget limits outright rather than prompting for approval.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setRules({ ...rules, strictPolicyMode: !rules.strictPolicyMode })}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    rules.strictPolicyMode ? 'bg-[#003087]' : 'bg-[#DFE7F1]'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-subtle transition duration-200 ease-in-out ${
                      rules.strictPolicyMode ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

            </div>

          </div>

          {/* Category Caps Breakdown */}
          <div className="p-6 rounded-3xl bg-white border border-[#DFE7F1] shadow-card space-y-4">
            <h2 className="text-sm font-bold text-[#092C65] flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-[#003087]" />
              <span>Category Budget Allocations</span>
            </h2>

            <div className="space-y-3.5">
              {(Object.keys(rules.categoryCaps) as ProductCategory[]).map((cat) => {
                const spent = rules.categoryCurrentSpend[cat] || 0;
                const cap = rules.categoryCaps[cat] || 500;
                const catPercent = Math.min(100, Math.round((spent / cap) * 100));

                return (
                  <div key={cat} className="p-3.5 rounded-2xl bg-[#F4F7FD] border border-[#DFE7F1]">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-[#092C65]">{cat}</span>
                      <div className="flex items-center gap-1 font-mono text-[#536782]">
                        <span>${spent.toFixed(0)}</span>
                        <span className="text-[#7E92AB]">/</span>
                        <input
                          type="number"
                          value={cap}
                          onChange={(e) =>
                            setRules({
                              ...rules,
                              categoryCaps: {
                                ...rules.categoryCaps,
                                [cat]: Number(e.target.value),
                              },
                            })
                          }
                          className="w-16 px-1.5 py-0.5 bg-white border border-[#DFE7F1] rounded-md text-[#003087] font-bold text-right"
                        />
                      </div>
                    </div>

                    <div className="w-full h-1.5 bg-[#DFE7F1] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          catPercent > 90 ? 'bg-[#BE123C]' : catPercent > 70 ? 'bg-[#B45309]' : 'bg-[#003087]'
                        }`}
                        style={{ width: `${catPercent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Spend Rule Simulator */}
        <div className="lg:col-span-5">
          <div className="p-6 rounded-3xl bg-white border border-[#DFE7F1] shadow-card sticky top-24 space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-md bg-[#EBF2FA] text-[#003087]">
                <Sparkles className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm text-[#092C65]">
                Policy Impact Simulator
              </h3>
            </div>
            <p className="text-xs text-[#536782] leading-relaxed">
              Test how PayPilot's agentic policy checks will evaluate a potential purchase before placing an order.
            </p>

            <div className="space-y-4 text-xs">
              <div>
                <label className="text-[#092C65] block mb-1 font-semibold">Purchase Amount ($)</label>
                <input
                  type="number"
                  value={simAmount}
                  onChange={(e) => setSimAmount(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl bg-[#F4F7FD] border border-[#DFE7F1] text-[#092C65] font-mono focus:outline-none focus:border-[#003087]"
                />
              </div>

              <div>
                <label className="text-[#092C65] block mb-1 font-semibold">Target Category</label>
                <select
                  value={simCategory}
                  onChange={(e) => setSimCategory(e.target.value as ProductCategory)}
                  className="w-full p-2.5 rounded-xl bg-[#F4F7FD] border border-[#DFE7F1] text-[#092C65] focus:outline-none focus:border-[#003087]"
                >
                  <option value="Developer Gear">Developer Gear</option>
                  <option value="Audio & Sound">Audio & Sound</option>
                  <option value="Ergonomics">Ergonomics</option>
                  <option value="Smart Productivity">Smart Productivity</option>
                </select>
              </div>

              <button
                onClick={handleSimulate}
                className="w-full py-2.5 rounded-xl bg-[#003087] hover:bg-[#092C65] text-white font-semibold text-xs shadow-sm transition-colors"
              >
                Run Policy Evaluation
              </button>

              {simResult && (
                <div
                  className={`p-4 rounded-xl border text-xs leading-relaxed animate-in fade-in ${
                    simResult.status === 'pass'
                      ? 'bg-[#E6F7F1] border-[#0D7856]/20 text-[#0D7856]'
                      : simResult.status === 'warning'
                      ? 'bg-[#FEF3C7] border-[#B45309]/30 text-[#B45309]'
                      : 'bg-[#FFE4E6] border-[#BE123C]/30 text-[#BE123C]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold mb-1">
                    {simResult.status === 'pass' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#0D7856]" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-[#B45309]" />
                    )}
                    <span className="uppercase tracking-wider font-mono text-[11px]">
                      {simResult.status}
                    </span>
                  </div>
                  <p>{simResult.message}</p>
                </div>
              )}

            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
