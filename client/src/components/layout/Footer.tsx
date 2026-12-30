import React from 'react';
import { ShieldCheck, Cpu, Code2, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-[#1F2C44] bg-[#07090E] text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <span className="font-extrabold text-xl tracking-tight text-white font-mono">
                Pay<span className="text-emerald-400">Pilot</span>
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] uppercase font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Hackathon Edition
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed mb-4">
              PayPilot brings autonomous intelligence to corporate and personal commerce. 
              Powered by Google Gemini structured reasoning and PayPal Orders REST API sandbox checkout with 
              mandatory cryptographic approval gating.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                Zero-Trust Spend Policy
              </span>
              <span className="flex items-center gap-1 text-paypal-light">
                <Cpu className="w-3.5 h-3.5" />
                PayPal Orders v2 REST
              </span>
              <span className="flex items-center gap-1 text-purple-400">
                <Code2 className="w-3.5 h-3.5" />
                Gemini 1.5/2.0
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono mb-3">
              Architecture
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="hover:text-slate-200 transition-colors">Server-Side PayPal Token Isolation</li>
              <li className="hover:text-slate-200 transition-colors">Gemini JSON Function Schemas</li>
              <li className="hover:text-slate-200 transition-colors">Deterministic Spending Rules Engine</li>
              <li className="hover:text-slate-200 transition-colors">Immutable Transaction Audit Trail</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono mb-3">
              PayPal Hackathon
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="hover:text-slate-200 transition-colors">Category: Agentic AI Commerce</li>
              <li className="hover:text-slate-200 transition-colors">Sandbox: api-m.sandbox.paypal.com</li>
              <li className="hover:text-slate-200 transition-colors">License: MIT Open Source</li>
              <li className="hover:text-slate-200 transition-colors">Deployment: Production Ready (Render)</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-[#1F2C44]/50 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 PayPilot. Built for the PayPal AI Hackathon. All rights reserved.</p>
          <p className="font-mono text-slate-400">
            "Your money. Your rules. Your AI."
          </p>
        </div>
      </div>
    </footer>
  );
};
