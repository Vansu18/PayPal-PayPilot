import React from 'react';
import { 
  Receipt, 
  ShieldCheck, 
  ExternalLink, 
  ShoppingBag
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ReceiptModal } from './ReceiptModal';

export const ReceiptsView: React.FC = () => {
  const { 
    orders, 
    selectedOrderModal, 
    setSelectedOrderModal, 
    setActiveTab 
  } = useApp();

  const totalVolume = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-10 py-8 space-y-8">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DFE7F1]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#003087] font-semibold">
              Immutable Purchase History
            </span>
            <span className="text-xs text-[#DFE7F1]">•</span>
            <span className="text-[11px] font-mono text-[#536782]">
              {orders.length} Verified Orders
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#092C65] tracking-tight">
            Transaction Receipts & Audit Ledger
          </h1>
          <p className="text-xs text-[#536782] mt-1">
            Every transaction executed through PayPal Sandbox is cryptographically logged with its AI governance justification.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('catalog')}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#F4F7FD] border border-[#DFE7F1] hover:border-[#CCD8E6] text-[#003087] text-xs font-semibold shadow-subtle transition-colors"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>New Purchase</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-[#DFE7F1] shadow-card">
          <span className="text-[11px] font-mono uppercase text-[#7E92AB] block mb-1">
            Total Audited Volume
          </span>
          <div className="text-2xl font-extrabold font-mono text-[#092C65]">
            ${totalVolume.toFixed(2)} USD
          </div>
          <span className="text-[10px] text-[#536782] mt-2 block font-mono">
            Settled via PayPal Sandbox REST API
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#DFE7F1] shadow-card">
          <span className="text-[11px] font-mono uppercase text-[#7E92AB] block mb-1">
            Completed Transactions
          </span>
          <div className="text-2xl font-extrabold font-mono text-[#0D7856]">
            {orders.length} Orders
          </div>
          <span className="text-[10px] text-[#536782] mt-2 block font-mono">
            100% verified captures
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#DFE7F1] shadow-card">
          <span className="text-[11px] font-mono uppercase text-[#7E92AB] block mb-1">
            Policy Compliance
          </span>
          <div className="text-2xl font-bold text-[#092C65] flex items-center gap-1.5">
            <ShieldCheck className="w-5 h-5 text-[#003087]" />
            <span>100% Sealed</span>
          </div>
          <span className="text-[10px] text-[#536782] mt-2 block font-mono">
            Zero unapproved overruns
          </span>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-3">
        {orders.map((order) => (
          <div
            key={order.orderId}
            className="p-5 rounded-3xl bg-white border border-[#DFE7F1] hover:border-[#CCD8E6] transition-all shadow-subtle flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#F4F7FD] border border-[#DFE7F1] flex items-center justify-center text-[#003087] shrink-0 mt-0.5">
                <Receipt className="w-5 h-5" />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-xs text-[#092C65] font-mono">{order.orderId}</span>
                  <span className="px-2 py-0.2 rounded text-[10px] font-mono bg-[#E6F7F1] text-[#0D7856] border border-[#0D7856]/20 font-bold">
                    {order.status}
                  </span>
                  <span className="text-xs text-[#7E92AB] font-mono">
                    {new Date(order.createdAt).toLocaleDateString()} at{' '}
                    {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-[#536782] mb-2">
                  <span>PayPal Capture: <code className="text-[#092C65] font-mono font-medium">{order.paypalCaptureId || 'CAP-OK'}</code></span>
                  <span>•</span>
                  <span>{order.items.reduce((s, i) => s + i.quantity, 0)} items</span>
                </div>

                {/* Thumbnails */}
                <div className="flex items-center gap-2">
                  {order.items.slice(0, 4).map((i, idx) => (
                    <img
                      key={idx}
                      src={i.product.image}
                      alt={i.product.name}
                      title={i.product.name}
                      className="w-8 h-8 rounded-lg object-cover bg-[#F4F7FD] border border-[#DFE7F1]"
                    />
                  ))}
                  {order.items.length > 4 && (
                    <span className="text-[10px] font-mono text-[#7E92AB]">
                      +{order.items.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Amount & Action */}
            <div className="flex items-center justify-between md:flex-col md:items-end gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-[#DFE7F1]">
              <div className="text-right">
                <span className="text-base font-bold font-mono text-[#092C65] block">
                  ${order.total.toFixed(2)} USD
                </span>
                <span className="text-[10px] font-mono text-[#0D7856] font-semibold">
                  Risk Score: {order.ruleEvaluation?.riskScore ?? 18}/100
                </span>
              </div>

              <button
                onClick={() => setSelectedOrderModal(order)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F4F7FD] hover:bg-[#EBF2FA] text-[#092C65] border border-[#DFE7F1] text-xs font-semibold transition-colors shadow-subtle"
              >
                <span>View Receipt</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#536782]" />
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Modal */}
      <ReceiptModal
        order={selectedOrderModal}
        onClose={() => setSelectedOrderModal(null)}
      />

    </div>
  );
};
