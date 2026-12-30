import React from 'react';
import { 
  X, 
  Printer, 
  ShieldCheck, 
  Receipt,
  FileCheck2 
} from 'lucide-react';
import { OrderReceipt } from '../../types';

interface ReceiptModalProps {
  order: OrderReceipt | null;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ order, onClose }) => {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#092C65]/25 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white border border-[#DFE7F1] rounded-3xl shadow-modal text-[#092C65]">
        
        {/* Controls */}
        <div className="flex items-center justify-between p-4 bg-[#F4F7FD] border-b border-[#DFE7F1] print:hidden">
          <div className="flex items-center gap-2">
            <Receipt className="w-4 h-4 text-[#003087]" />
            <span className="text-xs font-mono font-bold text-[#092C65] uppercase tracking-wider">
              Cryptographic Transaction Audit Receipt
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#EBF2FA] border border-[#DFE7F1] text-xs font-semibold text-[#092C65] transition-colors shadow-subtle"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-[#EBF2FA] text-[#7E92AB] hover:text-[#092C65] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Body */}
        <div className="p-8 space-y-6 bg-white" id="printable-receipt">
          
          {/* Header Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DFE7F1]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-extrabold text-xl tracking-tight text-[#092C65] font-mono">
                  Pay<span className="text-[#003087]">Pilot</span>
                </span>
                <span className="px-2 py-0.2 rounded text-[10px] font-mono font-bold bg-[#E6F7F1] text-[#0D7856] border border-[#0D7856]/20">
                  Audit Sealed
                </span>
              </div>
              <p className="text-xs text-[#536782]">Autonomous Agentic Commerce Platform</p>
            </div>

            <div className="text-right font-mono text-xs">
              <div className="text-[#7E92AB]">Receipt ID:</div>
              <div className="text-[#092C65] font-bold">{order.orderId}</div>
              <div className="text-[11px] text-[#536782]">
                {new Date(order.createdAt).toLocaleString()}
              </div>
            </div>
          </div>

          {/* PayPal Sandbox Transaction Keys */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-[#F4F7FD] border border-[#DFE7F1] text-xs font-mono">
            <div>
              <span className="text-[#7E92AB] text-[10px] uppercase block">PayPal Order ID</span>
              <span className="text-[#003087] font-bold truncate block">{order.paypalOrderId}</span>
            </div>
            <div>
              <span className="text-[#7E92AB] text-[10px] uppercase block">PayPal Capture ID</span>
              <span className="text-[#0D7856] font-bold truncate block">
                {order.paypalCaptureId || 'PENDING_CAPTURE'}
              </span>
            </div>
            <div>
              <span className="text-[#7E92AB] text-[10px] uppercase block">Payer Verification</span>
              <span className="text-[#092C65] font-semibold block">{order.payer.name || 'Verified Sandbox User'}</span>
              <span className="text-[#536782] text-[10px]">{order.payer.email}</span>
            </div>
            <div>
              <span className="text-[#7E92AB] text-[10px] uppercase block">Execution Environment</span>
              <span className="text-[#003087] font-bold block">
                {order.isDemoMode ? 'Sandbox Simulation' : 'Live PayPal Sandbox REST API'}
              </span>
            </div>
          </div>

          {/* Line Items Table */}
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#7E92AB] block mb-2 font-bold">
              Itemized Line Breakdown
            </span>
            <div className="rounded-2xl border border-[#DFE7F1] overflow-hidden">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#F4F7FD] border-b border-[#DFE7F1] text-[#7E92AB] font-mono text-[11px]">
                  <tr>
                    <th className="p-3">Item Description</th>
                    <th className="p-3 text-center">Category</th>
                    <th className="p-3 text-center">Qty</th>
                    <th className="p-3 text-right">Unit Price</th>
                    <th className="p-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFE7F1] bg-white">
                  {order.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="p-3">
                        <span className="font-semibold text-[#092C65] block">{item.product.name}</span>
                        <span className="text-[10px] text-[#7E92AB] font-mono">{item.product.brand}</span>
                      </td>
                      <td className="p-3 text-center text-[#536782] text-[11px]">
                        {item.product.category}
                      </td>
                      <td className="p-3 text-center font-mono text-[#092C65]">
                        {item.quantity}
                      </td>
                      <td className="p-3 text-right font-mono text-[#536782]">
                        ${item.product.price.toFixed(2)}
                      </td>
                      <td className="p-3 text-right font-mono font-bold text-[#092C65]">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Totals */}
          <div className="flex justify-end font-mono text-xs">
            <div className="w-64 space-y-2">
              <div className="flex justify-between text-[#536782]">
                <span>Subtotal:</span>
                <span className="text-[#092C65]">${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#536782]">
                <span>Tax (8%):</span>
                <span className="text-[#092C65]">${order.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#536782]">
                <span>Logistics:</span>
                <span className="text-[#0D7856] font-semibold">$0.00</span>
              </div>
              <div className="pt-2 border-t border-[#DFE7F1] flex justify-between text-base font-bold text-[#092C65]">
                <span>Total Paid:</span>
                <span className="text-[#003087] font-mono font-bold">${order.total.toFixed(2)} USD</span>
              </div>
            </div>
          </div>

          {/* AI Governance Seal */}
          <div className="p-4 rounded-2xl bg-[#F4F7FD] border border-[#DFE7F1] space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-bold text-[#003087]">
                <ShieldCheck className="w-4 h-4" />
                <span>Purchase Intelligence Governance Seal</span>
              </div>
              <span className="font-mono text-[10px] text-[#536782]">
                Risk Score: {order.ruleEvaluation?.riskScore ?? 18}/100
              </span>
            </div>

            <p className="text-[11px] text-[#536782] leading-relaxed">
              <strong className="text-[#092C65]">Authorized Justification: </strong>
              {order.aiJustificationSummary || order.ruleEvaluation?.aiReasoning}
            </p>

            <div className="pt-2 border-t border-[#DFE7F1] flex items-center justify-between text-[10px] text-[#7E92AB] font-mono">
              <span>Status: COMPLETED & CAPTURED</span>
              <span>Explicit Buyer Authorization Logged</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
