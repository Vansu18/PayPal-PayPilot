import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Lock, 
  ArrowRight, 
  Sparkles,
  Package,
  FileCheck2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { evaluateCart } from '../../services/api';
import { RuleEvaluationResult } from '../../types';
import { PayPalCheckoutModal } from '../checkout/PayPalCheckoutModal';

export const CartView: React.FC = () => {
  const { 
    cart, 
    cartTotal, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart, 
    setActiveTab 
  } = useApp();

  const [evaluation, setEvaluation] = useState<RuleEvaluationResult | null>(null);
  const [evaluating, setEvaluating] = useState<boolean>(false);
  const [userExplicitApproved, setUserExplicitApproved] = useState<boolean>(false);
  const [justification, setJustification] = useState<string>('');
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState<boolean>(false);

  const subtotal = cartTotal;
  const tax = subtotal * 0.08; // 8% sales tax
  const total = subtotal + tax;

  useEffect(() => {
    if (cart.length > 0) {
      runAudit();
    } else {
      setEvaluation(null);
    }
  }, [cart, subtotal]);

  const runAudit = async () => {
    setEvaluating(true);
    try {
      const res = await evaluateCart(cart, total);
      setEvaluation(res);
      if (!justification) {
        setJustification(res.aiReasoning);
      }
    } catch (err) {
      console.error('Audit failed:', err);
    } finally {
      setEvaluating(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="p-8 rounded-3xl bg-white border border-[#DFE7F1] shadow-card">
          <ShoppingBag className="w-8 h-8 text-[#7E92AB] mx-auto mb-3" />
          <h2 className="text-lg font-bold text-[#092C65] mb-1.5">Your Cart is Empty</h2>
          <p className="text-xs text-[#536782] max-w-sm mx-auto mb-6">
            Explore our curated catalog or consult our AI Shopping Agent to find equipment matching your spending rules.
          </p>
          <div className="flex justify-center gap-3">
            <button
              onClick={() => setActiveTab('assistant')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#003087] hover:bg-[#092C65] text-white font-semibold text-xs shadow-sm transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI Agent</span>
            </button>
            <button
              onClick={() => setActiveTab('catalog')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F4F7FD] hover:bg-[#EBF2FA] border border-[#DFE7F1] text-[#092C65] text-xs font-semibold transition-colors"
            >
              <Package className="w-3.5 h-3.5 text-[#536782]" />
              <span>Browse Catalog</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isBlocked = Boolean(evaluation && !evaluation.compliant);

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-10 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-[#DFE7F1]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#003087] font-semibold">
              Gated Checkout Flow
            </span>
            <span className="text-xs text-[#DFE7F1]">•</span>
            <span className="text-[11px] font-mono text-[#536782]">
              {cart.length} item{cart.length > 1 ? 's' : ''}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#092C65] tracking-tight">
            Cart Review & Explicit Approval
          </h1>
        </div>

        <button
          onClick={clearCart}
          className="text-xs text-[#536782] hover:text-[#BE123C] transition-colors flex items-center gap-1.5"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Cart</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Cart Items List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-3xl bg-white border border-[#DFE7F1] shadow-card divide-y divide-[#DFE7F1] overflow-hidden">
            {cart.map((item) => (
              <div key={item.product.id} className="p-4 flex gap-4 items-center">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 rounded-xl object-cover bg-[#F4F7FD] border border-[#DFE7F1] shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-mono text-[#7E92AB]">{item.product.brand}</div>
                  <h4 className="font-bold text-xs text-[#092C65] truncate mb-1">
                    {item.product.name}
                  </h4>
                  <div className="text-xs font-mono text-[#092C65] font-bold">
                    ${item.product.price.toFixed(2)}
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2 bg-[#F4F7FD] border border-[#DFE7F1] rounded-lg p-1 shrink-0">
                  <button
                    onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                    className="p-1 rounded hover:bg-[#EBF2FA] text-[#092C65]"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-mono font-bold px-1.5">{item.quantity}</span>
                  <button
                    onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                    className="p-1 rounded hover:bg-[#EBF2FA] text-[#092C65]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-right shrink-0 min-w-16">
                  <span className="text-xs font-mono font-bold text-[#092C65] block">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-[10px] text-[#7E92AB] hover:text-[#BE123C] transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing breakdown */}
          <div className="p-5 rounded-3xl bg-white border border-[#DFE7F1] shadow-card space-y-2 text-xs font-mono">
            <div className="flex justify-between text-[#536782]">
              <span>Subtotal:</span>
              <span className="text-[#092C65]">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[#536782]">
              <span>Estimated Tax (8%):</span>
              <span className="text-[#092C65]">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[#536782]">
              <span>Logistics & Handling:</span>
              <span className="text-[#0D7856] font-semibold">FREE (Enterprise Tier-1)</span>
            </div>
            <div className="pt-2 border-t border-[#DFE7F1] flex justify-between text-sm font-bold text-[#092C65]">
              <span>Total Authorized:</span>
              <span className="text-[#003087] font-mono font-bold">${total.toFixed(2)} USD</span>
            </div>
          </div>
        </div>

        {/* Right: Purchase Intelligence Audit & Approval Gate */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* AI Intelligence Audit Card */}
          <div className="p-5 rounded-3xl bg-white border border-[#DFE7F1] shadow-card space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-[#DFE7F1]">
              <div className="flex items-center gap-2">
                <div className="p-1 rounded-md bg-[#EBF2FA] text-[#003087]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-xs text-[#092C65]">
                  Purchase Intelligence Audit
                </h3>
              </div>

              {evaluation && (
                <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold ${
                  evaluation.riskScore < 30 
                    ? 'bg-[#E6F7F1] text-[#0D7856] border border-[#0D7856]/20'
                    : evaluation.riskScore < 60
                    ? 'bg-[#FEF3C7] text-[#B45309] border border-[#B45309]/20'
                    : 'bg-[#FFE4E6] text-[#BE123C] border border-[#BE123C]/20'
                }`}>
                  Risk: {evaluation.riskScore}/100
                </span>
              )}
            </div>

            {evaluating ? (
              <div className="py-6 text-center text-xs text-[#536782] font-mono">
                <div className="w-5 h-5 border-2 border-[#003087] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                <span>Running policy validation...</span>
              </div>
            ) : evaluation ? (
              <div className="space-y-3 text-xs">
                
                {/* AI Rationale Summary */}
                <div className="p-3.5 rounded-xl bg-[#F4F7FD] border border-[#DFE7F1] text-[#092C65] leading-relaxed">
                  <span className="font-bold text-[#092C65] block mb-0.5">Policy Rationale:</span>
                  {evaluation.aiReasoning}
                </div>

                {/* Passed Checks */}
                {evaluation.passedChecks.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase text-[#0D7856] block font-bold">
                      Passed Guardrails:
                    </span>
                    {evaluation.passedChecks.map((chk, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[#092C65] text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0D7856] shrink-0 mt-0.5" />
                        <span>{chk}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Warnings */}
                {evaluation.warnings.length > 0 && (
                  <div className="p-2.5 rounded-xl bg-[#FEF3C7] border border-[#B45309]/30 space-y-1 text-[#B45309] text-[11px]">
                    <span className="font-bold flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3 text-[#B45309]" />
                      Policy Warnings:
                    </span>
                    {evaluation.warnings.map((warn, i) => (
                      <p key={i}>{warn}</p>
                    ))}
                  </div>
                )}

                {/* Violations */}
                {evaluation.violations.length > 0 && (
                  <div className="p-2.5 rounded-xl bg-[#FFE4E6] border border-[#BE123C]/30 space-y-1 text-[#BE123C] text-[11px]">
                    <span className="font-bold flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3 text-[#BE123C]" />
                      Hard Violations:
                    </span>
                    {evaluation.violations.map((vio, i) => (
                      <p key={i}>{vio}</p>
                    ))}
                  </div>
                )}

              </div>
            ) : null}

          </div>

          {/* Mandatory Explicit Approval Gate */}
          <div className="p-5 rounded-3xl bg-white border border-[#DFE7F1] shadow-card space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-md bg-[#EBF2FA] text-[#003087]">
                <FileCheck2 className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-xs text-[#092C65]">
                Buyer Explicit Authorization Gate
              </h3>
            </div>

            <p className="text-[11px] text-[#536782] leading-relaxed">
              PayPilot enforces zero-unauthorized-capture security. Review the justification and explicitly authorize this transaction to unlock the PayPal payment gateway.
            </p>

            {/* Justification note */}
            <div>
              <label className="text-[11px] text-[#092C65] block mb-1 font-mono font-semibold">
                Business Justification:
              </label>
              <textarea
                value={justification}
                onChange={(e) => setJustification(e.target.value)}
                rows={2}
                className="w-full p-2.5 bg-[#F4F7FD] border border-[#DFE7F1] rounded-xl text-xs text-[#092C65] focus:outline-none focus:border-[#003087]"
                placeholder="State the business rationale or purpose for this purchase..."
              />
            </div>

            {/* Checkbox */}
            <label className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F4F7FD] border border-[#DFE7F1] cursor-pointer hover:border-[#CCD8E6] transition-colors">
              <input
                type="checkbox"
                checked={userExplicitApproved}
                onChange={(e) => setUserExplicitApproved(e.target.checked)}
                className="mt-0.5 accent-[#003087] w-4 h-4 rounded cursor-pointer"
              />
              <span className="text-xs text-[#092C65] select-none leading-relaxed">
                <strong className="text-[#092C65]">I explicitly authorize PayPilot</strong> to initiate and capture payment of 
                <span className="text-[#003087] font-mono font-bold"> ${total.toFixed(2)} USD</span> via PayPal Sandbox under my spending rules.
              </span>
            </label>

            {/* Launch Checkout Button */}
            <button
              onClick={() => setIsCheckoutModalOpen(true)}
              disabled={!userExplicitApproved || isBlocked}
              className="w-full py-3.5 px-4 rounded-xl bg-[#003087] hover:bg-[#092C65] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-xs shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Proceed to PayPal Sandbox Checkout</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {isBlocked && (
              <p className="text-[11px] text-[#BE123C] text-center font-mono">
                Order violates strict spending rules. Adjust cart or modify limits in Spending Rules tab.
              </p>
            )}

          </div>

        </div>

      </div>

      {/* Checkout Modal */}
      <PayPalCheckoutModal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        tax={tax}
        subtotal={subtotal}
        total={total}
        justification={justification}
      />

    </div>
  );
};
