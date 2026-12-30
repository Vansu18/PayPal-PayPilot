import React from 'react';
import { 
  LayoutDashboard, 
  Bot, 
  Package, 
  Scale, 
  SlidersHorizontal, 
  ShoppingCart, 
  Receipt,
  ChevronLeft,
  ChevronRight,
  Search,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { useApp, AppTab } from '../../context/AppContext';

interface SidebarProps {
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  isMobileOpen, 
  setIsMobileOpen,
  isCollapsed,
  setIsCollapsed
}) => {
  const { activeTab, setActiveTab, cartCount, spendingRules, paypalConfig } = useApp();

  const mainMenuItems: { tab: AppTab; label: string; icon: React.ReactNode; badge?: number | string }[] = [
    { tab: 'overview', label: 'Dashboard', icon: <LayoutDashboard className="w-[18px] h-[18px] shrink-0" /> },
    { tab: 'assistant', label: 'AI Shopping Agent', icon: <Bot className="w-[18px] h-[18px] shrink-0" /> },
    { tab: 'catalog', label: 'Product Catalog', icon: <Package className="w-[18px] h-[18px] shrink-0" /> },
    { tab: 'compare', label: 'Comparison Studio', icon: <Scale className="w-[18px] h-[18px] shrink-0" /> },
    { tab: 'rules', label: 'Spending Rules', icon: <SlidersHorizontal className="w-[18px] h-[18px] shrink-0" /> },
    { 
      tab: 'cart', 
      label: 'Cart & Approvals', 
      icon: <ShoppingCart className="w-[18px] h-[18px] shrink-0" />,
      badge: cartCount > 0 ? cartCount : undefined
    },
    { tab: 'receipts', label: 'Receipts & Audit', icon: <Receipt className="w-[18px] h-[18px] shrink-0" /> },
  ];

  const currentSpend = spendingRules?.currentMonthlySpend || 1120.00;
  const monthlyCap = spendingRules?.monthlyBudget || 2500.00;
  const spendPercent = Math.min(100, Math.round((currentSpend / monthlyCap) * 100));

  const handleNavClick = (tab: AppTab) => {
    setActiveTab(tab);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-40 bg-[#092C65]/20 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar Container (Matching Image 2 Reference) */}
      <aside
        className={`fixed lg:sticky top-0 h-screen z-50 flex flex-col bg-white border-r border-[#DFE7F1] transition-all duration-200 ease-in-out shrink-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${isCollapsed ? 'w-[76px]' : 'w-[250px]'}`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-[#DFE7F1]">
          <div 
            onClick={() => handleNavClick('overview')}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            <div className="w-8 h-8 rounded-xl bg-[#003087] flex items-center justify-center text-white font-bold text-sm shadow-sm group-hover:bg-[#092C65] transition-colors">
              P
            </div>
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="font-extrabold text-base tracking-tight text-[#092C65]">
                  PayPilot
                </span>
                <span className="text-[10px] font-mono text-[#536782] tracking-wider -mt-1">
                  Fintech Commerce
                </span>
              </div>
            )}
          </div>

          {/* Desktop Collapse Toggle */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-[#536782] hover:text-[#092C65] hover:bg-[#F4F7FD] transition-colors"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Quick Search Bar (Matching Image 2) */}
        {!isCollapsed && (
          <div className="px-3 pt-3">
            <div 
              onClick={() => handleNavClick('catalog')}
              className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#F4F7FD] border border-[#DFE7F1] text-xs text-[#536782] cursor-pointer hover:border-[#CCD8E6] transition-colors"
            >
              <div className="flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-[#7E92AB]" />
                <span>Search catalog...</span>
              </div>
              <span className="font-mono text-[10px] text-[#7E92AB] bg-white px-1.5 py-0.5 rounded border border-[#DFE7F1]">
                ⌘K
              </span>
            </div>
          </div>
        )}

        {/* Navigation List (Matching Image 2) */}
        <nav className="flex-1 px-3 py-3 space-y-4 overflow-y-auto no-scrollbar">
          
          <div>
            {!isCollapsed && (
              <span className="px-3 text-[10px] font-mono font-bold uppercase tracking-wider text-[#7E92AB] block mb-2">
                Main Menu
              </span>
            )}
            <div className="space-y-1">
              {mainMenuItems.map((item) => {
                const isActive = activeTab === item.tab;
                return (
                  <button
                    key={item.tab}
                    onClick={() => handleNavClick(item.tab)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-[#092C65] text-white shadow-sm'
                        : 'text-[#536782] hover:text-[#092C65] hover:bg-[#F4F7FD]'
                    } ${isCollapsed ? 'justify-center px-0' : ''}`}
                    title={isCollapsed ? item.label : undefined}
                  >
                    <span className={isActive ? 'text-white' : 'text-[#536782]'}>
                      {item.icon}
                    </span>

                    {!isCollapsed && (
                      <span className="flex-1 text-left tracking-tight truncate">{item.label}</span>
                    )}

                    {!isCollapsed && item.badge !== undefined && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                        isActive ? 'bg-white text-[#092C65]' : 'bg-[#003087] text-white'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Portal Links */}
          <div>
            {!isCollapsed && (
              <span className="px-3 text-[10px] font-mono font-bold uppercase tracking-wider text-[#7E92AB] block mb-2">
                Public Site
              </span>
            )}
            <button
              onClick={() => handleNavClick('landing')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-[#536782] hover:text-[#092C65] hover:bg-[#F4F7FD] transition-colors ${
                isCollapsed ? 'justify-center px-0' : ''
              }`}
              title="Landing Page"
            >
              <ExternalLink className="w-[18px] h-[18px] shrink-0 text-[#7E92AB]" />
              {!isCollapsed && (
                <span className="flex-1 text-left tracking-tight">Editorial Showcase</span>
              )}
            </button>
          </div>

        </nav>

        {/* Bottom Spending Widget & Profile (Matching Image 2) */}
        <div className="p-3 border-t border-[#DFE7F1] space-y-2.5">
          
          {/* Monthly Budget Glance (Hidden when collapsed) */}
          {!isCollapsed && (
            <div 
              onClick={() => handleNavClick('rules')}
              className="p-3 rounded-2xl bg-[#F4F7FD] border border-[#DFE7F1] hover:border-[#CCD8E6] cursor-pointer transition-colors"
            >
              <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                <span className="text-[#536782]">Cycle Budget</span>
                <span className="font-bold text-[#092C65]">${currentSpend.toFixed(0)} / ${monthlyCap.toFixed(0)}</span>
              </div>
              <div className="w-full h-1.5 bg-[#DFE7F1] rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full bg-[#003087] transition-all duration-500"
                  style={{ width: `${spendPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between mt-2 text-[10px] text-[#536782]">
                <span>{spendPercent}% used</span>
                <span className="text-[#0D7856] font-semibold">${(monthlyCap - currentSpend).toFixed(0)} remaining</span>
              </div>
            </div>
          )}

          {/* User Profile Pill (Matching Image 2 top right) */}
          <div className={`flex items-center gap-2.5 px-2 py-1.5 rounded-xl text-xs text-[#536782] ${isCollapsed ? 'justify-center' : ''}`}>
            <div className="w-8 h-8 rounded-full bg-[#EBF2FA] border border-[#DFE7F1] flex items-center justify-center text-[#003087] font-bold shrink-0">
              VS
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="font-bold text-[#092C65] text-xs truncate">
                  Vansh Sharma
                </p>
                <p className="text-[10px] text-[#536782] truncate font-mono">
                  {paypalConfig?.isConfigured ? 'PayPal Sandbox Verified' : 'PayPal Demo Sandbox'}
                </p>
              </div>
            )}
          </div>

        </div>
      </aside>
    </>
  );
};
