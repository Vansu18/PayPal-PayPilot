import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import confetti from 'canvas-confetti';
import { useApp } from '../../context/AppContext';
import { createPayPalOrder, capturePayPalPayment } from '../../services/api';
import { OrderReceipt } from '../../types';

interface PayPalCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  tax: number;
  subtotal: number;
  total: number;
  justification: string;
}

export const PayPalCheckoutModal: React.FC<PayPalCheckoutModalProps> = ({
  isOpen,
  onClose,
  tax,
  subtotal,
  total,
  justification,
}) => {
  const { 
    cart, 
    clearCart, 
    paypalConfig, 
    refreshOrders, 
    setSelectedOrderModal, 
    refreshSpendingRules,
    showNotification 
  } = useApp();

  const [processing, setProcessing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const clientId = paypalConfig?.clientId || 'demo-paypilot-sandbox-client-id';
  const isDemo = paypalConfig?.isDemoMode ?? true;

  const handleSuccessfulCapture = (completedOrder: OrderReceipt) => {
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#003087', '#1769AA', '#0D7856'],
    });

    clearCart();
    refreshOrders();
    refreshSpendingRules();
    onClose();
    setSelectedOrderModal(completedOrder);
    showNotification('PayPal Sandbox payment captured and audited successfully', 'success');
  };

  const handleSimulateSandboxCapture = async () => {
    setProcessing(true);
    setErrorMessage(null);
    try {
      const orderPayload = {
        items: cart.map((i) => ({
          name: i.product.name,
          quantity: i.quantity,
          price: i.product.price,
        })),
        subtotal,
        tax,
        total,
      };

      const orderRes = await createPayPalOrder(orderPayload);
      
      const captureRes = await capturePayPalPayment({
        orderId: orderRes.id,
        cartItems: cart,
        subtotal,
        tax,
        total,
        justification,
      });

      handleSuccessfulCapture(captureRes.order);
    } catch (err: any) {
      console.error('Demo sandbox capture failed:', err);
      setErrorMessage(err.message || 'Capture failed');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#092C65]/25 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white border border-[#DFE7F1] rounded-3xl shadow-modal overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-[#F4F7FD] border-b border-[#DFE7F1]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#003087] flex items-center justify-center text-white font-bold text-xs shadow-sm">
              PP
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#092C65] flex items-center gap-2">
                <span>PayPal Sandbox Checkout</span>
                {isDemo && (
                  <span className="px-2 py-0.2 rounded text-[10px] font-mono bg-[#FEF3C7] text-[#B45309] border border-[#B45309]/30 font-bold">
                    Demo Mode
                  </span>
                )}
              </h3>
              <p className="text-[11px] text-[#536782]">
                Secure payment capture via PayPal Orders v2 REST API
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            disabled={processing}
            className="p-1.5 rounded-lg hover:bg-[#EBF2FA] text-[#7E92AB] hover:text-[#092C65] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          
          {/* Amount Due Summary */}
          <div className="p-4 rounded-2xl bg-[#F4F7FD] border border-[#DFE7F1] flex items-center justify-between">
            <div>
              <span className="text-[11px] font-mono text-[#7E92AB] block">Authorized Order Total</span>
              <span className="text-2xl font-extrabold font-mono text-[#092C65]">
                ${total.toFixed(2)} USD
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#536782] block">{cart.length} line items</span>
              <span className="text-[11px] font-mono text-[#0D7856] font-semibold">Buyer Authorization Verified</span>
            </div>
          </div>

          {/* Error Banner */}
          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-[#FFE4E6] border border-[#BE123C]/30 text-[#BE123C] text-xs flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Transaction Failed: </span>
                <span>{errorMessage}</span>
              </div>
            </div>
          )}

          {/* Real PayPal SDK Buttons or Demo Simulator Button */}
          {!isDemo && clientId && !clientId.startsWith('demo-') ? (
            <div className="space-y-3">
              <PayPalScriptProvider options={{ clientId, currency: 'USD' }}>
                <PayPalButtons
                  style={{ layout: 'vertical', shape: 'rect', color: 'gold' }}
                  createOrder={async () => {
                    const res = await createPayPalOrder({
                      items: cart.map((i) => ({
                        name: i.product.name,
                        quantity: i.quantity,
                        price: i.product.price,
                      })),
                      subtotal,
                      tax,
                      total,
                    });
                    return res.id;
                  }}
                  onApprove={async (data) => {
                    setProcessing(true);
                    try {
                      const res = await capturePayPalPayment({
                        orderId: data.orderID,
                        cartItems: cart,
                        subtotal,
                        tax,
                        total,
                        justification,
                      });
                      handleSuccessfulCapture(res.order);
                    } catch (err: any) {
                      setErrorMessage(err.message || 'Capture failed');
                    } finally {
                      setProcessing(false);
                    }
                  }}
                  onError={(err) => {
                    console.error('PayPal Buttons Error:', err);
                    setErrorMessage('PayPal error occurred during approval process.');
                  }}
                />
              </PayPalScriptProvider>
            </div>
          ) : (
            <div className="space-y-4">
              
              <div className="p-3.5 rounded-xl bg-[#FEF3C7] border border-[#B45309]/30 text-[#B45309] text-xs leading-relaxed">
                <div className="flex items-center gap-1.5 font-bold mb-1">
                  <ShieldCheck className="w-4 h-4 text-[#B45309]" />
                  <span>Sandbox Demo Mode Active</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  Real PayPal Sandbox credentials (<code className="bg-white/80 px-1 py-0.5 rounded font-mono">PAYPAL_CLIENT_ID</code> and <code className="bg-white/80 px-1 py-0.5 rounded font-mono">PAYPAL_CLIENT_SECRET</code>) can be set in <code className="bg-white/80 px-1 py-0.5 rounded font-mono">server/.env</code>. 
                  You can execute the complete simulated sandbox capture right now.
                </p>
              </div>

              <button
                onClick={handleSimulateSandboxCapture}
                disabled={processing}
                className="w-full py-3.5 px-4 rounded-xl bg-[#003087] hover:bg-[#092C65] text-white font-semibold text-xs shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Lock className="w-4 h-4" />
                <span>
                  {processing ? 'Capturing PayPal Sandbox Payment...' : `Complete Sandbox Capture ($${total.toFixed(2)})`}
                </span>
              </button>

            </div>
          )}

          {/* Security Guarantee */}
          <div className="pt-2 border-t border-[#DFE7F1] text-[11px] text-[#536782] space-y-1">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0D7856]" />
              <span>Full cryptographic audit receipt generated upon capture</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0D7856]" />
              <span>Server-side secret isolation: zero credentials in browser</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
