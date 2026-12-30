import React, { useState } from 'react';
import { 
  Bot, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  Sparkles, 
  Scale, 
  SlidersHorizontal,
  ChevronRight,
  ExternalLink,
  ShoppingBag,
  Star,
  Check
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const LandingPage: React.FC = () => {
  const { setActiveTab, addToCart } = useApp();
  const [activeDemo, setActiveDemo] = useState<number>(0);

  const demoScenarios = [
    {
      query: 'Find noise-canceling headphones for remote focus under $350',
      title: 'Sony WH-1000XM5',
      brand: 'Sony',
      price: '$349.99',
      score: '94/100',
      ruleStatus: 'Within $500 single-item limit & $600 Audio cap',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80',
      specs: '30h Battery • Dual Processor V1 • LDAC Audio',
      productId: 'prod-aud-01'
    },
    {
      query: 'Ergonomic desk chair with lumbar support under $500',
      title: 'Branch Ergonomic Chair Pro',
      brand: 'Branch',
      price: '$349.00',
      score: '98/100',
      ruleStatus: 'Pre-approved within company ergonomics stipend',
      image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=700&q=80',
      specs: '8-point Lumbar • BIFMA Level 3 • Breathable Mesh',
      productId: 'prod-erg-02'
    },
    {
      query: 'Mechanical keyboard with hot-swappable switches under $200',
      title: 'Keychron Q1 Pro Wireless',
      brand: 'Keychron',
      price: '$199.99',
      score: '92/100',
      ruleStatus: 'Auto-approved (< $200 approval threshold)',
      image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=700&q=80',
      specs: 'CNC Aluminum Body • QMK/VIA • Pre-lubed Switches',
      productId: 'prod-dev-01'
    }
  ];

  const current = demoScenarios[activeDemo];

  return (
    <div className="min-h-screen bg-[#F4F7FD] text-[#092C65] selection:bg-[#003087]/15 selection:text-[#003087]">
      
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#DFE7F1]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('overview')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#003087] flex items-center justify-center text-white font-bold text-base shadow-sm group-hover:bg-[#092C65] transition-colors">
              P
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight text-[#092C65]">
                PayPilot
              </span>
              <span className="text-[10px] font-mono text-[#536782] tracking-wider uppercase -mt-1">
                PayPal AI Hackathon
              </span>
            </div>
          </div>

          {/* Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#536782]">
            <a href="#features" className="hover:text-[#092C65] transition-colors">Features</a>
            <a href="#demo" className="hover:text-[#092C65] transition-colors">How It Works</a>
            <button onClick={() => setActiveTab('catalog')} className="hover:text-[#092C65] transition-colors">Catalog</button>
            <button onClick={() => setActiveTab('rules')} className="hover:text-[#092C65] transition-colors">Spending Rules</button>
          </nav>

          {/* Right Action */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('overview')}
              className="px-5 py-2.5 rounded-xl bg-[#003087] hover:bg-[#092C65] text-white font-semibold text-xs tracking-wide shadow-sm transition-all"
            >
              Open Dashboard
            </button>
          </div>

        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Confident Editorial Copy */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Pill Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#DFE7F1] shadow-subtle text-xs font-semibold text-[#003087]">
                <span className="w-2 h-2 rounded-full bg-[#003087]" />
                <span className="tracking-wider uppercase text-[11px] font-mono">Agentic Commerce Engine</span>
              </div>

              {/* Exact Requested Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#092C65] tracking-tight leading-[1.12]">
                Every purchase deserves a smarter decision.
              </h1>

              {/* Exact Requested Supporting Text */}
              <p className="text-base sm:text-lg text-[#536782] leading-relaxed max-w-xl">
                Discover better products. Understand every trade-off. Stay within your budget. You remain in control of every payment.
              </p>

              {/* Two CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => setActiveTab('assistant')}
                  className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#003087] hover:bg-[#092C65] text-white font-semibold text-sm shadow-card transition-all hover:translate-y-[-1px]"
                >
                  <Bot className="w-4 h-4" />
                  <span>Start shopping</span>
                  <ArrowRight className="w-4 h-4 ml-0.5" />
                </button>

                <a
                  href="#features"
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#EBF2FA] border border-[#DFE7F1] text-[#092C65] font-semibold text-sm shadow-subtle transition-all"
                >
                  Explore how it works
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-[#DFE7F1]/80 flex flex-wrap items-center gap-6 text-xs text-[#536782]">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D7856]" />
                  <span>PayPal Orders v2 REST</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D7856]" />
                  <span>Google Gemini 1.5/2.0</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D7856]" />
                  <span>Zero-Unauthorized-Capture</span>
                </div>
              </div>

            </div>

            {/* Right Column: Premium Studio Hardware Composition (Reference Image 1) */}
            <div className="lg:col-span-5 relative">
              
              {/* Studio hardware showcase container */}
              <div className="relative rounded-3xl bg-white border border-[#DFE7F1] p-6 shadow-modal space-y-5">
                
                {/* Composition Image */}
                <div className="relative h-64 sm:h-72 rounded-2xl bg-[#F4F7FD] overflow-hidden border border-[#DFE7F1]">
                  <img
                    src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80"
                    alt="Dell UltraSharp 4K Hub Monitor"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Floating Value Pill */}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-white/95 backdrop-blur-md border border-[#DFE7F1] text-xs font-mono font-semibold text-[#003087] shadow-sm">
                    Dell 4K Hub • 96/100 Value
                  </div>

                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-[#E6F7F1]/95 backdrop-blur-md border border-[#0D7856]/20 text-[11px] font-mono font-semibold text-[#0D7856] shadow-sm">
                    Policy OK
                  </div>
                </div>

                {/* Floating Active AI Decision Overlay */}
                <div className="p-4 rounded-2xl bg-[#F4F7FD] border border-[#DFE7F1] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#092C65] flex items-center gap-1.5">
                      <Bot className="w-3.5 h-3.5 text-[#003087]" />
                      PayPilot Sourcing Engine
                    </span>
                    <span className="font-mono text-[10px] text-[#536782]">Just Now</span>
                  </div>

                  <p className="text-xs text-[#536782] leading-relaxed">
                    "Identified Dell UltraSharp 32" 4K. Built-in 90W USB-C hub and RJ45 ethernet eliminates cable clutter. Complies with Developer Gear $1,000 cap."
                  </p>

                  <div className="pt-2 border-t border-[#DFE7F1] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-[#536782] block">Approved Price</span>
                      <span className="text-sm font-bold font-mono text-[#092C65]">$689.99 USD</span>
                    </div>

                    <button
                      onClick={() => setActiveTab('assistant')}
                      className="px-3.5 py-1.5 rounded-lg bg-[#003087] hover:bg-[#092C65] text-white text-xs font-semibold transition-colors shadow-subtle"
                    >
                      Stage in Cart
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Interactive Demonstration Section */}
      <section id="demo" className="py-20 bg-white border-y border-[#DFE7F1]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#003087]">
              Interactive Simulation
            </span>
            <h2 className="text-3xl font-extrabold text-[#092C65] tracking-tight">
              Test PayPilot's Intelligence in Real Time
            </h2>
            <p className="text-sm text-[#536782]">
              Choose a prompt below to see how our Gemini reasoner evaluates specifications, budget caps, and value scores.
            </p>
          </div>

          {/* Scenario Tabs */}
          <div className="flex flex-wrap justify-center gap-2">
            {demoScenarios.map((s, idx) => (
              <button
                key={idx}
                onClick={() => setActiveDemo(idx)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  activeDemo === idx
                    ? 'bg-[#003087] text-white shadow-sm'
                    : 'bg-[#F4F7FD] text-[#536782] hover:text-[#092C65] border border-[#DFE7F1]'
                }`}
              >
                "{s.query}"
              </button>
            ))}
          </div>

          {/* Active Result Card */}
          <div className="max-w-4xl mx-auto rounded-3xl bg-[#F4F7FD] border border-[#DFE7F1] p-8 shadow-card">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              <div className="md:col-span-5">
                <div className="h-56 rounded-2xl bg-white border border-[#DFE7F1] overflow-hidden p-2">
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#536782]">{current.brand}</span>
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold bg-[#E6F7F1] text-[#0D7856] border border-[#0D7856]/20">
                    {current.score} Value Score
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#092C65]">
                  {current.title}
                </h3>

                <div className="text-2xl font-bold font-mono text-[#092C65]">
                  {current.price}
                </div>

                <p className="text-xs text-[#536782] font-mono">
                  {current.specs}
                </p>

                <div className="p-3.5 rounded-xl bg-white border border-[#DFE7F1] text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold text-[#003087]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Rule Engine Evaluation:</span>
                  </div>
                  <p className="text-[#536782]">{current.ruleStatus}</p>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <button
                    onClick={() => setActiveTab('assistant')}
                    className="px-5 py-2.5 rounded-xl bg-[#003087] hover:bg-[#092C65] text-white font-semibold text-xs shadow-sm transition-colors"
                  >
                    Launch Assistant with Prompt
                  </button>
                  <button
                    onClick={() => setActiveTab('compare')}
                    className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#EBF2FA] border border-[#DFE7F1] text-[#092C65] font-medium text-xs transition-colors"
                  >
                    Compare Alternatives
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Four Core Features (Exact Requested Title: "Shopping, with intelligence built in.") */}
      <section id="features" className="py-24 max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
        
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#003087]">
            Core Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#092C65] tracking-tight">
            Shopping, with intelligence built in.
          </h2>
          <p className="text-sm text-[#536782]">
            Four foundational capabilities working synchronously to protect your capital and elevate your workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Feature 1: Discover */}
          <div className="p-6 rounded-2xl bg-white border border-[#DFE7F1] shadow-card hover:border-[#CCD8E6] transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#EBF2FA] flex items-center justify-center text-[#003087]">
              <Bot className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#092C65]">Discover</h3>
            <p className="text-xs text-[#536782] leading-relaxed">
              Describe what you want in plain words. PayPilot parses technical requirements, queries the verified catalog, and recommends the highest value hardware.
            </p>
            <div className="pt-2 text-xs font-semibold text-[#003087] flex items-center gap-1">
              <span>Natural Prompting</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Feature 2: Compare */}
          <div className="p-6 rounded-2xl bg-white border border-[#DFE7F1] shadow-card hover:border-[#CCD8E6] transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#EBF2FA] flex items-center justify-center text-[#003087]">
              <Scale className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#092C65]">Compare</h3>
            <p className="text-xs text-[#536782] leading-relaxed">
              Never guess between two similar items. PayPilot builds a structured spec matrix with clear verdicts on Best Overall, Best Value, and trade-off rationales.
            </p>
            <div className="pt-2 text-xs font-semibold text-[#003087] flex items-center gap-1">
              <span>Spec Diff Matrix</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Feature 3: Protect (Control) */}
          <div className="p-6 rounded-2xl bg-white border border-[#DFE7F1] shadow-card hover:border-[#CCD8E6] transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#EBF2FA] flex items-center justify-center text-[#003087]">
              <SlidersHorizontal className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#092C65]">Protect</h3>
            <p className="text-xs text-[#536782] leading-relaxed">
              Configure personal or team spending rules. PayPilot enforces single-item ceilings, category budget caps, and spend velocity controls before checkout.
            </p>
            <div className="pt-2 text-xs font-semibold text-[#003087] flex items-center gap-1">
              <span>Policy Guardrails</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Feature 4: Approve */}
          <div className="p-6 rounded-2xl bg-white border border-[#DFE7F1] shadow-card hover:border-[#CCD8E6] transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#EBF2FA] flex items-center justify-center text-[#003087]">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#092C65]">Approve</h3>
            <p className="text-xs text-[#536782] leading-relaxed">
              Strict zero-unauthorized-capture security. Funds are only captured through the real PayPal Orders REST API after your explicit review and confirmation.
            </p>
            <div className="pt-2 text-xs font-semibold text-[#003087] flex items-center gap-1">
              <span>PayPal Orders v2</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

        </div>

      </section>

      {/* Final Call to Action */}
      <section className="py-20 bg-white border-t border-[#DFE7F1]">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#092C65] tracking-tight">
            Ready to experience autonomous commerce?
          </h2>
          <p className="text-sm text-[#536782] max-w-xl mx-auto leading-relaxed">
            Deploy the intelligent shopping assistant, configure your spending rules, and run secure PayPal Sandbox checkouts right in your browser.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={() => setActiveTab('overview')}
              className="px-6 py-3.5 rounded-xl bg-[#003087] hover:bg-[#092C65] text-white font-semibold text-sm shadow-card transition-all"
            >
              Launch PayPilot Dashboard
            </button>
            <button
              onClick={() => setActiveTab('catalog')}
              className="px-6 py-3.5 rounded-xl bg-[#F4F7FD] hover:bg-[#EBF2FA] border border-[#DFE7F1] text-[#092C65] font-semibold text-sm transition-all"
            >
              Browse Hardware Catalog
            </button>
          </div>
        </div>
      </section>

      {/* Refined Footer */}
      <footer className="border-t border-[#DFE7F1] bg-[#F4F7FD] py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#536782]">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#092C65]">PayPilot</span>
            <span>•</span>
            <span>PayPal AI Hackathon 2026 Edition</span>
            <span>•</span>
            <span>MIT License</span>
          </div>
          <p className="font-mono text-[11px] text-[#536782]">
            "Every purchase deserves a smarter decision."
          </p>
        </div>
      </footer>

    </div>
  );
};
