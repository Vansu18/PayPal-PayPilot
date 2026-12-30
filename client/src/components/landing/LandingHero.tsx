import React, { useState } from 'react';
import { 
  Bot, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  Package, 
  Scale, 
  FileText,
  DollarSign,
  TrendingUp,
  Receipt,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ProductCategory } from '../../types';

export const LandingHero: React.FC = () => {
  const { 
    setActiveTab, 
    spendingRules, 
    orders, 
    setSelectedOrderModal, 
    addToCart 
  } = useApp();

  const [activeScenario, setActiveScenario] = useState<number>(0);

  const scenarios = [
    {
      query: 'Find noise-canceling headphones for remote focus under $350',
      productName: 'Sony WH-1000XM5',
      brand: 'Sony',
      price: 349.99,
      category: 'Audio & Sound',
      valueScore: 94,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
      ruleVerdict: 'Compliant with $500 single item cap & $600 Audio allowance.',
      rationale: 'Industry-leading dual-processor active noise cancellation. Eliminates speech chatter and background acoustic rumble.',
      productId: 'prod-aud-01'
    },
    {
      query: 'Suggest an ergonomic desk chair with lumbar support under $500',
      productName: 'Branch Ergonomic Chair Pro',
      brand: 'Branch',
      price: 349.00,
      category: 'Ergonomics',
      valueScore: 98,
      image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=600&q=80',
      ruleVerdict: 'Auto-approved within company ergonomics stipend ($800 cap).',
      rationale: '8-point lumbar adjustment and double-woven nylon mesh. BIFMA Level 3 certified with optimal spinal decompression.',
      productId: 'prod-erg-02'
    },
    {
      query: 'Mechanical keyboard for software engineering under $200',
      productName: 'Keychron Q1 Pro Wireless',
      brand: 'Keychron',
      price: 199.99,
      category: 'Developer Gear',
      valueScore: 92,
      image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80',
      ruleVerdict: 'Under $200 threshold: zero secondary approval needed.',
      rationale: 'Full CNC machined aluminum chassis with pre-lubed linear switches and QMK/VIA web-based remapping.',
      productId: 'prod-dev-01'
    },
  ];

  const current = scenarios[activeScenario];
  const monthlySpend = spendingRules?.currentMonthlySpend || 1120;
  const monthlyBudget = spendingRules?.monthlyBudget || 2500;
  const budgetBuffer = monthlyBudget - monthlySpend;
  const utilization = Math.min(100, Math.round((monthlySpend / monthlyBudget) * 100));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      
      {/* Editorial Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E4E6DF]">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#176B50] font-semibold">
              Autonomous Commerce Platform
            </span>
            <span className="text-xs text-[#D4D8CF]">•</span>
            <span className="text-[11px] font-mono text-[#626B66]">
              PayPal AI Hackathon 2026
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#171C19] leading-tight">
            Executive Spend Intelligence & Agentic Sourcing
          </h1>
          <p className="text-xs sm:text-sm text-[#626B66] mt-1.5 leading-relaxed">
            PayPilot sources hardware, enforces company spending guardrails, and executes cryptographically authorized PayPal Sandbox checkout.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setActiveTab('assistant')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#176B50] hover:bg-[#12543E] text-white text-xs font-semibold shadow-subtle transition-all"
          >
            <Bot className="w-4 h-4" />
            <span>Launch AI Agent</span>
          </button>
          <button
            onClick={() => setActiveTab('catalog')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-[#FAFBF7] border border-[#E4E6DF] hover:border-[#D4D8CF] text-[#171C19] text-xs font-medium shadow-subtle transition-all"
          >
            <Package className="w-4 h-4 text-[#626B66]" />
            <span>Browse Catalog</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1 */}
        <div className="p-5 rounded-2xl bg-white border border-[#E4E6DF] shadow-subtle">
          <span className="text-[11px] font-mono text-[#626B66] uppercase tracking-wider block mb-1">
            Monthly Spend
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-[#171C19]">
              ${monthlySpend.toFixed(2)}
            </span>
            <span className="text-xs text-[#8F9993] font-mono">
              / ${monthlyBudget.toFixed(0)}
            </span>
          </div>
          <div className="w-full h-1.5 bg-[#EFEFE8] rounded-full mt-3 overflow-hidden">
            <div 
              className="h-full bg-[#176B50] rounded-full" 
              style={{ width: `${utilization}%` }}
            />
          </div>
          <span className="text-[10px] text-[#626B66] mt-2 block font-mono">
            {utilization}% budget utilized
          </span>
        </div>

        {/* Metric 2 */}
        <div className="p-5 rounded-2xl bg-white border border-[#E4E6DF] shadow-subtle">
          <span className="text-[11px] font-mono text-[#626B66] uppercase tracking-wider block mb-1">
            Available Buffer
          </span>
          <div className="text-2xl font-bold font-mono text-[#176B50]">
            ${budgetBuffer.toFixed(2)}
          </div>
          <span className="text-[11px] text-[#626B66] mt-3 block leading-normal">
            Max single purchase: <strong className="text-[#171C19]">${spendingRules?.maxSingleTransaction || 500}</strong>
          </span>
          <span className="text-[10px] text-[#8F9993] block font-mono mt-0.5">
            Auto-approved under ${spendingRules?.requireApprovalAbove || 200}
          </span>
        </div>

        {/* Metric 3 */}
        <div className="p-5 rounded-2xl bg-white border border-[#E4E6DF] shadow-subtle">
          <span className="text-[11px] font-mono text-[#626B66] uppercase tracking-wider block mb-1">
            Policy Compliance
          </span>
          <div className="flex items-center gap-1.5 text-2xl font-bold text-[#171C19]">
            <CheckCircle2 className="w-5 h-5 text-[#176B50]" />
            <span>100%</span>
          </div>
          <span className="text-[11px] text-[#626B66] mt-3 block leading-normal">
            Zero unapproved overruns
          </span>
          <span className="text-[10px] text-[#8F9993] block font-mono mt-0.5">
            Deterministic rule validation
          </span>
        </div>

        {/* Metric 4 */}
        <div className="p-5 rounded-2xl bg-white border border-[#E4E6DF] shadow-subtle">
          <span className="text-[11px] font-mono text-[#626B66] uppercase tracking-wider block mb-1">
            PayPal Payment Rails
          </span>
          <div className="text-2xl font-bold text-[#171C19] flex items-center gap-1.5">
            <Lock className="w-5 h-5 text-[#255E7E]" />
            <span className="text-lg">Orders v2 REST</span>
          </div>
          <span className="text-[11px] text-[#626B66] mt-3 block leading-normal">
            Cryptographic capture gate
          </span>
          <span className="text-[10px] text-[#8F9993] block font-mono mt-0.5">
            Sandbox intent: CAPTURE
          </span>
        </div>

      </div>

      {/* Interactive AI Agent Sourcing Showcase */}
      <div className="rounded-2xl bg-white border border-[#E4E6DF] shadow-card overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-[#E4E6DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-[#176B50] uppercase tracking-wider font-mono">
                Interactive Sourcing Engine
              </span>
            </div>
            <h2 className="text-lg font-bold text-[#171C19]">
              Simulate Real-World Agent Execution
            </h2>
            <p className="text-xs text-[#626B66] mt-0.5">
              Select a hardware prompt below to inspect the AI matching score, spending rule verdict, and recommendations.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('assistant')}
            className="self-start sm:self-auto flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#FAFBF7] hover:bg-[#EFEFE8] border border-[#E4E6DF] text-xs font-medium text-[#171C19] transition-colors"
          >
            <span>Open Full Chat Session</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#626B66]" />
          </button>
        </div>

        {/* Prompt Selector Pills */}
        <div className="p-4 bg-[#FAFBF7] border-b border-[#E4E6DF] flex flex-wrap gap-2">
          {scenarios.map((s, idx) => (
            <button
              key={idx}
              onClick={() => setActiveScenario(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium text-left transition-all ${
                activeScenario === idx
                  ? 'bg-white text-[#176B50] font-semibold border border-[#DBEDE5] shadow-subtle'
                  : 'bg-transparent text-[#626B66] hover:text-[#171C19] hover:bg-[#EFEFE8] border border-transparent'
              }`}
            >
              "{s.query}"
            </button>
          ))}
        </div>

        {/* Result Preview Box */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Product image & details */}
            <div className="md:col-span-5 flex gap-4 items-center">
              <img
                src={current.image}
                alt={current.productName}
                className="w-28 h-28 rounded-xl object-cover bg-[#EFEFE8] border border-[#E4E6DF] shrink-0"
              />
              <div className="min-w-0">
                <span className="text-[11px] font-mono text-[#8F9993] block">
                  {current.brand} • {current.category}
                </span>
                <h3 className="font-bold text-sm text-[#171C19] truncate mb-1">
                  {current.productName}
                </h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-base font-bold font-mono text-[#171C19]">
                    ${current.price.toFixed(2)}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#EDF6F2] text-[#176B50] border border-[#DBEDE5]">
                    {current.valueScore}/100 Value
                  </span>
                </div>
                <button
                  onClick={() => {
                    const found = scenarios[activeScenario];
                    addToCart({
                      id: found.productId,
                      name: found.productName,
                      brand: found.brand,
                      category: found.category as any,
                      price: found.price,
                      rating: 4.8,
                      reviewsCount: 500,
                      image: found.image,
                      summary: found.rationale,
                      description: found.rationale,
                      specs: {},
                      tags: [],
                      pros: [],
                      cons: [],
                      inStock: true,
                      stockCount: 10,
                      valueScore: found.valueScore
                    });
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#176B50] hover:bg-[#12543E] text-white text-xs font-semibold shadow-subtle transition-colors"
                >
                  Stage in Cart
                </button>
              </div>
            </div>

            {/* AI Policy Assessment */}
            <div className="md:col-span-7 space-y-3">
              <div className="p-3.5 rounded-xl bg-[#FAFBF7] border border-[#E4E6DF] text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-[#176B50] mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Spending Rule Verification:</span>
                </div>
                <p className="text-[#3A423E] text-xs leading-relaxed">
                  {current.ruleVerdict}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAFBF7] border border-[#E4E6DF] text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-[#171C19] mb-1">
                  <Bot className="w-4 h-4 text-[#176B50]" />
                  <span>Agent Technical Rationale:</span>
                </div>
                <p className="text-[#626B66] text-xs leading-relaxed">
                  {current.rationale}
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Two-Column Lower Grid: Category Spend & Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Category Budget Allocation */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-white border border-[#E4E6DF] shadow-subtle space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E4E6DF]">
            <h3 className="font-bold text-sm text-[#171C19]">
              Department Category Budgets
            </h3>
            <button
              onClick={() => setActiveTab('rules')}
              className="text-xs font-semibold text-[#176B50] hover:underline"
            >
              Adjust Caps
            </button>
          </div>

          <div className="space-y-4">
            {spendingRules && (Object.entries(spendingRules.categoryCaps) as [ProductCategory, number][]).map(([cat, cap]) => {
              const spent = spendingRules.categoryCurrentSpend[cat] || 0;
              const pct = Math.min(100, Math.round((spent / cap) * 100));

              return (
                <div key={cat} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#171C19]">{cat}</span>
                    <span className="font-mono text-[11px] text-[#626B66]">
                      ${spent.toFixed(0)} <span className="text-[#8F9993]">/ ${cap.toFixed(0)}</span>
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#EFEFE8] rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all ${
                        pct > 90 ? 'bg-[#C2410C]' : pct > 70 ? 'bg-[#D97706]' : 'bg-[#176B50]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Completed Transactions */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-white border border-[#E4E6DF] shadow-subtle space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E4E6DF]">
            <h3 className="font-bold text-sm text-[#171C19]">
              Recent PayPal Sandbox Captures
            </h3>
            <button
              onClick={() => setActiveTab('receipts')}
              className="text-xs font-semibold text-[#176B50] hover:underline"
            >
              Full Ledger ({orders.length})
            </button>
          </div>

          <div className="divide-y divide-[#E4E6DF]/60">
            {orders.slice(0, 3).map((order) => (
              <div 
                key={order.orderId}
                onClick={() => setSelectedOrderModal(order)}
                className="py-3 flex items-center justify-between cursor-pointer hover:bg-[#FAFBF7] px-2 rounded-lg transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-xs text-[#171C19]">
                      {order.orderId}
                    </span>
                    <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-[#EDF6F2] text-[#176B50] border border-[#DBEDE5]">
                      {order.status}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#626B66]">
                    {order.items.length} item{order.items.length > 1 ? 's' : ''} • {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="text-right">
                  <span className="font-mono font-bold text-xs text-[#171C19] block">
                    ${order.total.toFixed(2)}
                  </span>
                  <span className="text-[10px] text-[#176B50] font-mono">
                    View Receipt →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
