import React from 'react';
import { 
  Menu, 
  ShoppingCart, 
  ShieldCheck, 
  Sparkles,
  Search,
  Bell,
  Mail,
  ExternalLink 
} from 'lucide-react';
import { useApp, AppTab } from '../../context/AppContext';

interface HeaderProps {
  onMobileMenuToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMobileMenuToggle }) => {
  const { 
    activeTab, 
    setActiveTab, 
    cartCount, 
    cartTotal,
    spendingRules, 
    paypalConfig 
  } = useApp();

  const tabLabels: Record<AppTab, { title: string; subtitle: string }> = {
    landing: { title: 'Editorial Showcase', subtitle: 'Public product landing page' },
    overview: { title: 'Dashboard', subtitle: 'Financial command center & spending analytics' },
    assistant: { title: 'AI Shopping Agent', subtitle: 'Natural-language hardware sourcing' },
    catalog: { title: 'Product Catalog', subtitle: 'Verified developer & workplace hardware' },
    compare: { title: 'Comparison Studio', subtitle: 'Side-by-side spec matrix & AI verdict' },
    rules: { title: 'Spending Rules', subtitle: 'Policy thresholds & budget controls' },
    cart: { title: 'Cart & Approvals', subtitle: 'Audit verification & explicit authorization' },
    receipts: { title: 'Receipts & Audit', subtitle: 'Cryptographic ledger & printable invoices' },
  };

  const currentSpend = spendingRules?.currentMonthlySpend || 1120.00;
  const monthlyCap = spendingRules?.monthlyBudget || 2500.00;
  const currentView = tabLabels[activeTab] || tabLabels.overview;

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#DFE7F1] px-4 sm:px-8 flex items-center justify-between">
      
      {/* Left: Mobile Toggle & Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden p-2 rounded-xl text-[#536782] hover:text-[#092C65] hover:bg-[#F4F7FD] transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#7E92AB]">PayPilot</span>
            <span className="text-xs text-[#DFE7F1]">/</span>
            <h2 className="text-sm font-bold tracking-tight text-[#092C65]">
              {currentView.title}
            </h2>
          </div>
          <span className="hidden sm:block text-[11px] text-[#536782] -mt-0.5">
            {currentView.subtitle}
          </span>
        </div>
      </div>

      {/* Right: Actions & Status (Matching Image 2 Reference) */}
      <div className="flex items-center gap-3">
        
        {/* Monthly Budget Pill */}
        <div 
          onClick={() => setActiveTab('rules')}
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F4F7FD] border border-[#DFE7F1] text-xs cursor-pointer hover:border-[#CCD8E6] transition-colors"
          title="Click to view spending rules"
        >
          <span className="text-[#536782] font-mono text-[11px]">Cycle:</span>
          <span className="font-bold text-[#092C65] font-mono">${currentSpend.toFixed(0)}</span>
          <span className="text-[#7E92AB] font-mono text-[11px]">/ ${monthlyCap.toFixed(0)}</span>
          <div className="w-12 h-1.5 bg-[#DFE7F1] rounded-full overflow-hidden ml-1">
            <div 
              className="h-full bg-[#003087] rounded-full"
              style={{ width: `${Math.min(100, (currentSpend / monthlyCap) * 100)}%` }}
            />
          </div>
        </div>

        {/* PayPal Sandbox Status Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F4F7FD] border border-[#DFE7F1] text-xs">
          <span 
            className={`w-2 h-2 rounded-full ${
              paypalConfig?.isConfigured ? 'bg-[#0D7856]' : 'bg-[#B45309]'
            }`} 
          />
          <span className="font-semibold text-[#092C65] text-[11px] hidden sm:inline">
            {paypalConfig?.isConfigured ? 'PayPal Sandbox' : 'Demo Sandbox'}
          </span>
          <span className="font-mono text-[10px] text-[#536782] hidden lg:inline">
            v2 REST
          </span>
        </div>

        {/* Cart Quick Button */}
        <button
          onClick={() => setActiveTab('cart')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all shadow-subtle ${
            cartCount > 0 
              ? 'bg-[#003087] hover:bg-[#092C65] text-white' 
              : 'bg-white hover:bg-[#F4F7FD] border border-[#DFE7F1] text-[#536782]'
          }`}
          aria-label="View Cart"
        >
          <ShoppingCart className="w-4 h-4" />
          <span className="hidden sm:inline">Cart</span>
          {cartCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full font-mono text-[10px] bg-white text-[#003087] font-bold">
              {cartCount}
            </span>
          )}
          {cartCount > 0 && (
            <span className="hidden md:inline font-mono font-normal opacity-90">
              • ${cartTotal.toFixed(0)}
            </span>
          )}
        </button>

      </div>

    </header>
  );
};
