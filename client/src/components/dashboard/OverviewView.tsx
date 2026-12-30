import React, { useState } from 'react';
import { 
  Bot, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  Package, 
  Scale, 
  Receipt,
  Sparkles,
  TrendingUp,
  Info,
  ChevronDown,
  Calendar,
  ExternalLink,
  Laptop,
  Headphones,
  Armchair,
  Key
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const OverviewView: React.FC = () => {
  const { 
    setActiveTab, 
    spendingRules, 
    orders, 
    setSelectedOrderModal, 
    addToCart 
  } = useApp();

  const [activeTabFilter, setActiveTabFilter] = useState<'all' | 'hardware' | 'peripherals'>('all');
  const [hoveredMonth, setHoveredMonth] = useState<string | null>('May');

  const monthlySpend = spendingRules?.currentMonthlySpend || 1120.00;
  const monthlyBudget = spendingRules?.monthlyBudget || 2500.00;
  const availableBuffer = monthlyBudget - monthlySpend;
  const spendPercent = Math.min(100, Math.round((monthlySpend / monthlyBudget) * 100));

  // Category breakdown calculations
  const devSpend = spendingRules?.categoryCurrentSpend['Developer Gear'] || 499.98;
  const audioSpend = spendingRules?.categoryCurrentSpend['Audio & Sound'] || 249.99;
  const ergoSpend = spendingRules?.categoryCurrentSpend['Ergonomics'] || 189.99;
  const smartSpend = spendingRules?.categoryCurrentSpend['Smart Productivity'] || 180.04;

  const devPct = Math.round((devSpend / monthlySpend) * 100);
  const audioPct = Math.round((audioSpend / monthlySpend) * 100);
  const ergoPct = Math.round((ergoSpend / monthlySpend) * 100);
  const smartPct = Math.max(1, 100 - devPct - audioPct - ergoPct);

  // Monthly velocity data for the column chart
  const monthsData = [
    { name: 'Jan', value: 420, height: 35 },
    { name: 'Feb', value: 680, height: 50 },
    { name: 'Mar', value: 890, height: 65 },
    { name: 'Apr', value: 950, height: 70 },
    { name: 'May', value: 1120, height: 85, active: true },
    { name: 'Jun', value: 780, height: 58 },
    { name: 'Jul', value: 840, height: 62 },
    { name: 'Aug', value: 920, height: 68 },
    { name: 'Sep', value: 710, height: 52 },
    { name: 'Oct', value: 880, height: 65 },
    { name: 'Nov', value: 990, height: 75 },
    { name: 'Dec', value: 650, height: 48 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 space-y-8">
      
      {/* Top Welcome Header (Matching Image 2 Reference) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DFE7F1]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#092C65] tracking-tight">
              Welcome back, Vansh 👋
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#536782]">
            Financial command center • Spend velocity, budget guardrails, and real-time PayPal sandbox transactions.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('assistant')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#003087] hover:bg-[#092C65] text-white font-semibold text-xs shadow-sm transition-all"
          >
            <Bot className="w-4 h-4" />
            <span>Launch AI Agent</span>
          </button>
          <button
            onClick={() => setActiveTab('rules')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#EBF2FA] border border-[#DFE7F1] text-[#092C65] font-semibold text-xs transition-all shadow-subtle"
          >
            <ShieldCheck className="w-4 h-4 text-[#003087]" />
            <span>Spending Rules</span>
          </button>
        </div>
      </div>

      {/* Top 2 Cards Row (Matching Image 2: Earning/Spend Overview & Spending Breakdown) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Card 1: Monthly Spend Overview with Sparkline Curve */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-white border border-[#DFE7F1] shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-[#536782] font-medium">
              <span>Spending Overview</span>
              <Info className="w-3.5 h-3.5 text-[#7E92AB]" />
            </div>
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F4F7FD] border border-[#DFE7F1] text-xs font-medium text-[#092C65] cursor-pointer">
              <span>This Month</span>
              <ChevronDown className="w-3 h-3 text-[#536782]" />
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#092C65]">
              ${monthlySpend.toFixed(2)}
            </span>
            <span className="px-2 py-0.5 rounded-md text-xs font-mono font-semibold bg-[#E6F7F1] text-[#0D7856] border border-[#0D7856]/20">
              +{spendPercent}% of Cap
            </span>
          </div>

          {/* Smooth Area Curve SVG Graphic (Matching Image 2) */}
          <div className="relative pt-4">
            
            {/* Active Tooltip Pill */}
            <div className="absolute top-0 right-1/4 -translate-y-2 bg-[#092C65] text-white px-3 py-1 rounded-lg text-xs font-mono font-semibold shadow-md flex items-center gap-1 z-10">
              <span>May 2026:</span>
              <span className="text-[#EBF2FA]">${monthlySpend.toFixed(2)}</span>
            </div>

            <svg viewBox="0 0 500 140" className="w-full h-32 overflow-visible">
              <defs>
                <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#003087" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#003087" stopOpacity="0.00" />
                </linearGradient>
              </defs>

              {/* Area under curve */}
              <path
                d="M 20,110 Q 90,80 150,90 T 280,60 T 380,40 T 480,25 L 480,135 L 20,135 Z"
                fill="url(#spendGradient)"
              />

              {/* Line curve */}
              <path
                d="M 20,110 Q 90,80 150,90 T 280,60 T 380,40 T 480,25"
                fill="none"
                stroke="#003087"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Data points */}
              <circle cx="20" cy="110" r="3.5" fill="#003087" />
              <circle cx="150" cy="90" r="3.5" fill="#003087" />
              <circle cx="280" cy="60" r="3.5" fill="#003087" />
              <circle cx="380" cy="40" r="5" fill="#003087" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="480" cy="25" r="3.5" fill="#003087" />
            </svg>

            {/* Month Axis Labels */}
            <div className="flex justify-between text-[11px] font-mono text-[#7E92AB] pt-1">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span className="text-[#003087] font-bold">May</span>
              <span>Jun</span>
            </div>
          </div>
        </div>

        {/* Card 2: Category Breakdown with Segmented Bar (Matching Image 2) */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-white border border-[#DFE7F1] shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-[#536782] font-medium">
              <span>Spending Breakdown</span>
              <Info className="w-3.5 h-3.5 text-[#7E92AB]" />
            </div>
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F4F7FD] border border-[#DFE7F1] text-xs font-medium text-[#092C65] cursor-pointer">
              <span>This Month</span>
              <ChevronDown className="w-3 h-3 text-[#536782]" />
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#092C65]">
              ${monthlySpend.toFixed(2)}
            </span>
            <span className="text-xs text-[#536782] font-mono">
              of ${monthlyBudget.toFixed(0)} cap
            </span>
          </div>

          <span className="text-xs text-[#536782] block font-mono">
            Segmented Category Allocation
          </span>

          {/* Continuous Multi-Color Segmented Bar (Matching Image 2) */}
          <div className="w-full h-8 rounded-xl overflow-hidden flex bg-[#DFE7F1] p-0.5 border border-[#DFE7F1]">
            <div 
              style={{ width: `${devPct}%` }} 
              className="bg-[#003087] h-full rounded-l-lg transition-all" 
              title={`Developer Gear: $${devSpend.toFixed(2)}`}
            />
            <div 
              style={{ width: `${audioPct}%` }} 
              className="bg-[#1769AA] h-full transition-all" 
              title={`Audio & Sound: $${audioSpend.toFixed(2)}`}
            />
            <div 
              style={{ width: `${ergoPct}%` }} 
              className="bg-[#0D7856] h-full transition-all" 
              title={`Ergonomics: $${ergoSpend.toFixed(2)}`}
            />
            <div 
              style={{ width: `${smartPct}%` }} 
              className="bg-[#B45309] h-full rounded-r-lg transition-all" 
              title={`Smart Productivity: $${smartSpend.toFixed(2)}`}
            />
          </div>

          {/* Color-Coded Legend Grid */}
          <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#003087] shrink-0" />
              <div>
                <span className="text-[#536782] block text-[10px]">Developer Gear</span>
                <span className="font-bold text-[#092C65]">${devSpend.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1769AA] shrink-0" />
              <div>
                <span className="text-[#536782] block text-[10px]">Audio & Sound</span>
                <span className="font-bold text-[#092C65]">${audioSpend.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0D7856] shrink-0" />
              <div>
                <span className="text-[#536782] block text-[10px]">Ergonomics</span>
                <span className="font-bold text-[#092C65]">${ergoSpend.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B45309] shrink-0" />
              <div>
                <span className="text-[#536782] block text-[10px]">Smart Productivity</span>
                <span className="font-bold text-[#092C65]">${smartSpend.toFixed(2)}</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom 2 Cards Row (Matching Image 2: Cash Flow Columns & Upcoming Bill/Recent Activity) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Card 3: Spend Velocity Columns with Active Highlight (Matching Image 2) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white border border-[#DFE7F1] shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-[#536782] font-medium">
              <span>Spend Velocity & Buffer</span>
              <Info className="w-3.5 h-3.5 text-[#7E92AB]" />
            </div>
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F4F7FD] border border-[#DFE7F1] text-xs font-medium text-[#092C65] cursor-pointer">
              <span>Yearly ▾</span>
            </div>
          </div>

          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-3xl font-extrabold font-mono text-[#092C65]">
                ${monthlyBudget.toFixed(2)}
              </span>
              <span className="text-xs text-[#536782] block mt-0.5">
                Total Allocated Monthly Budget
              </span>
            </div>

            <div className="text-right">
              <span className="text-lg font-bold font-mono text-[#0D7856]">
                ${availableBuffer.toFixed(2)}
              </span>
              <span className="text-xs text-[#536782] block mt-0.5">
                Buffer Remaining
              </span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 pt-2">
            <button
              onClick={() => setActiveTabFilter('all')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                activeTabFilter === 'all'
                  ? 'bg-[#092C65] text-white'
                  : 'bg-[#F4F7FD] text-[#536782] hover:text-[#092C65]'
              }`}
            >
              All Purchases
            </button>
            <button
              onClick={() => setActiveTabFilter('hardware')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                activeTabFilter === 'hardware'
                  ? 'bg-[#092C65] text-white'
                  : 'bg-[#F4F7FD] text-[#536782] hover:text-[#092C65]'
              }`}
            >
              Hardware Only
            </button>
            <button
              onClick={() => setActiveTabFilter('peripherals')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                activeTabFilter === 'peripherals'
                  ? 'bg-[#092C65] text-white'
                  : 'bg-[#F4F7FD] text-[#536782] hover:text-[#092C65]'
              }`}
            >
              Peripherals
            </button>
          </div>

          {/* Column Bar Chart with Active Highlighted Blue Column (Image 2) */}
          <div className="relative pt-6 pb-2">
            
            {/* Active Tooltip over active month */}
            <div className="absolute top-0 left-[38%] -translate-x-1/2 bg-[#092C65] text-white px-3 py-1 rounded-lg text-xs font-mono font-semibold shadow-md flex items-center gap-1 z-10">
              <span>May: $1,120.00</span>
            </div>

            <div className="h-44 flex items-end justify-between gap-2 px-2">
              {monthsData.map((m) => (
                <div key={m.name} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="w-full max-w-[28px] h-36 flex items-end justify-center">
                    <div
                      style={{ height: `${m.height}%` }}
                      className={`w-full rounded-t-lg transition-all ${
                        m.active
                          ? 'bg-[#003087] ring-4 ring-[#003087]/20 shadow-md'
                          : 'bg-[#DFE7F1] group-hover:bg-[#CCD8E6]'
                      }`}
                    />
                  </div>
                  <span className={`text-[10px] font-mono ${m.active ? 'text-[#003087] font-bold' : 'text-[#7E92AB]'}`}>
                    {m.name}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Card 4: Recent Orders & AI Insights (Matching Image 2: Upcoming Bill list) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-white border border-[#DFE7F1] shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-[#092C65]">
              Recent Activity & Captures
            </h3>
            <button
              onClick={() => setActiveTab('receipts')}
              className="text-xs font-semibold text-[#003087] hover:underline"
            >
              Ledger ({orders.length})
            </button>
          </div>

          {/* Clean Transaction List (Matching Image 2 styling) */}
          <div className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <div
                key={order.orderId}
                onClick={() => setSelectedOrderModal(order)}
                className="p-3.5 rounded-2xl bg-[#F4F7FD] hover:bg-[#EBF2FA] border border-[#DFE7F1] cursor-pointer transition-colors flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#DFE7F1] flex items-center justify-center text-[#003087] shrink-0 shadow-subtle">
                    <Receipt className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-[#092C65]">
                      {order.orderId}
                    </h4>
                    <span className="text-[11px] text-[#536782]">
                      {order.items.length} items • {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-bold font-mono text-xs text-[#092C65] block">
                    ${order.total.toFixed(2)}
                  </span>
                  <span className="text-[10px] font-mono text-[#0D7856] font-semibold">
                    Captured ✓
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Personalized AI Insight Callout */}
          <div className="p-4 rounded-2xl bg-[#EBF2FA] border border-[#003087]/20 space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#003087]" />
              <span className="font-bold text-xs text-[#092C65]">
                Personalized AI Sourcing Insight
              </span>
            </div>
            <p className="text-xs text-[#536782] leading-relaxed">
              Your Developer Gear budget has <strong className="text-[#092C65]">$500.02</strong> remaining. Keychron Q1 Pro is currently 10% off and auto-approved.
            </p>
            <button
              onClick={() => setActiveTab('assistant')}
              className="text-xs font-semibold text-[#003087] hover:underline flex items-center gap-1 pt-1"
            >
              <span>Ask AI Agent about this recommendation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
