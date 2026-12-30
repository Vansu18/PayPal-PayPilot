import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { NotificationToast } from './components/layout/NotificationToast';

import { LandingPage } from './components/landing/LandingPage';
import { OverviewView } from './components/dashboard/OverviewView';
import { ProductCatalog } from './components/catalog/ProductCatalog';
import { AIAssistantView } from './components/assistant/AIAssistantView';
import { ComparisonStudio } from './components/compare/ComparisonStudio';
import { SpendingRulesManager } from './components/rules/SpendingRulesManager';
import { CartView } from './components/cart/CartView';
import { ReceiptsView } from './components/receipts/ReceiptsView';

const DashboardContent: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <main className="flex-1 pb-16">
      {activeTab === 'overview' && <OverviewView />}
      {activeTab === 'catalog' && <ProductCatalog />}
      {activeTab === 'assistant' && <AIAssistantView />}
      {activeTab === 'compare' && <ComparisonStudio />}
      {activeTab === 'rules' && <SpendingRulesManager />}
      {activeTab === 'cart' && <CartView />}
      {activeTab === 'receipts' && <ReceiptsView />}
    </main>
  );
};

const AppShell: React.FC = () => {
  const { activeTab } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);

  // If user is on the public editorial landing page (matching Image 1)
  if (activeTab === 'landing') {
    return (
      <div className="min-h-screen bg-[#F4F7FD] text-[#092C65]">
        <LandingPage />
        <NotificationToast />
      </div>
    );
  }

  // Otherwise, user is in the financial command center app (matching Image 2)
  return (
    <div className="min-h-screen bg-[#F4F7FD] text-[#092C65] flex">
      {/* Refined Sidebar */}
      <Sidebar 
        isMobileOpen={isMobileMenuOpen} 
        setIsMobileOpen={setIsMobileMenuOpen}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0 transition-all duration-200">
        <Header onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        <DashboardContent />
        
        {/* Footnote */}
        <footer className="mt-auto border-t border-[#DFE7F1] py-5 px-6 sm:px-10 text-xs text-[#536782] flex flex-col sm:flex-row items-center justify-between gap-2 bg-white">
          <p>© 2026 PayPilot. Built for the PayPal AI Hackathon.</p>
          <p className="font-mono text-[11px] text-[#536782]">
            "Every purchase deserves a smarter decision."
          </p>
        </footer>
      </div>

      <NotificationToast />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
};

export default App;
