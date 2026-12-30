import React, { useState } from 'react';
import { 
  X, 
  Check, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Scale, 
  ShieldCheck, 
  Star 
} from 'lucide-react';
import { Product } from '../../types';
import { useApp } from '../../context/AppContext';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const { addToCart, addToComparison, spendingRules, setActiveTab } = useApp();
  const [quantity, setQuantity] = useState<number>(1);

  if (!product) return null;

  const maxLimit = spendingRules?.maxSingleTransaction || 500;
  const itemTotal = product.price * quantity;
  const exceedsLimit = itemTotal > maxLimit;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    onClose();
  };

  const handleCompare = () => {
    addToComparison(product.id);
    setActiveTab('compare');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#092C65]/25 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#DFE7F1] rounded-3xl shadow-modal">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-[#F4F7FD] hover:bg-[#EBF2FA] text-[#536782] hover:text-[#092C65] transition-colors border border-[#DFE7F1]"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Image */}
          <div className="relative bg-[#F4F7FD] flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-[#DFE7F1]">
            <img
              src={product.image}
              alt={product.name}
              className="max-h-72 w-full object-cover rounded-2xl border border-[#DFE7F1] shadow-card"
            />
            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
              <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-white/95 backdrop-blur-sm text-[#003087] border border-[#DFE7F1] shadow-subtle">
                {product.valueScore}/100 Value Score
              </span>
              {product.isFeatured && (
                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-[#EBF2FA] text-[#003087] border border-[#003087]/20">
                  Featured
                </span>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#7E92AB] mb-1">
                <span>{product.brand}</span>
                <span className="text-[#003087] font-semibold">{product.category}</span>
              </div>

              <h2 className="text-xl font-extrabold text-[#092C65] mb-2 leading-tight">
                {product.name}
              </h2>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center text-[#B45309] text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-[#B45309] mr-1" />
                  <span>{product.rating}</span>
                </div>
                <span className="text-xs text-[#7E92AB]">
                  ({product.reviewsCount} reviews)
                </span>
                <span className="text-xs text-[#DFE7F1]">•</span>
                <span className={`text-xs font-semibold ${product.inStock ? 'text-[#0D7856]' : 'text-[#BE123C]'}`}>
                  {product.inStock ? `${product.stockCount} in stock` : 'Out of stock'}
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-4 pb-4 border-b border-[#DFE7F1]">
                <span className="text-2xl font-bold font-mono text-[#092C65]">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-sm font-mono text-[#7E92AB] line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#0D7856]">
                      Save ${(product.originalPrice - product.price).toFixed(2)}
                    </span>
                  </>
                )}
              </div>

              <p className="text-xs text-[#536782] leading-relaxed mb-4">
                {product.description}
              </p>

              {/* Policy Assessment */}
              <div className={`p-3 rounded-xl mb-4 text-xs border ${
                exceedsLimit 
                  ? 'bg-[#FEF3C7]/40 border-[#B45309]/30 text-[#B45309]' 
                  : 'bg-[#E6F7F1]/60 border-[#0D7856]/20 text-[#0D7856]'
              }`}>
                <div className="flex items-center gap-1.5 font-bold mb-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Spending Policy Assessment:</span>
                </div>
                {exceedsLimit ? (
                  <p className="text-[11px] leading-relaxed">
                    Total ${itemTotal.toFixed(2)} exceeds standard single-item ceiling (${maxLimit}). Explicit authorization will be required before PayPal captures payment.
                  </p>
                ) : (
                  <p className="text-[11px] leading-relaxed">
                    Total ${itemTotal.toFixed(2)} complies with single-item ceiling (${maxLimit}).
                  </p>
                )}
              </div>

              {/* Specs */}
              <div className="mb-4">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#7E92AB] block mb-2 font-bold">
                  Key Specifications
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  {Object.entries(product.specs).slice(0, 4).map(([k, v]) => (
                    <div key={k} className="p-2 rounded-lg bg-[#F4F7FD] border border-[#DFE7F1]">
                      <span className="text-[#7E92AB] block text-[10px]">{k}</span>
                      <span className="text-[#092C65] font-semibold truncate block">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-[#DFE7F1] flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#536782] font-medium">Quantity</span>
                <div className="flex items-center gap-2 bg-[#F4F7FD] border border-[#DFE7F1] rounded-lg p-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1 rounded hover:bg-[#EBF2FA] text-[#092C65]"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-mono font-bold px-2">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))}
                    className="p-1 rounded hover:bg-[#EBF2FA] text-[#092C65]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleCompare}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#F4F7FD] hover:bg-[#EBF2FA] border border-[#DFE7F1] text-xs font-semibold text-[#092C65] transition-colors"
                >
                  <Scale className="w-3.5 h-3.5 text-[#536782]" />
                  <span>Compare</span>
                </button>
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#003087] hover:bg-[#092C65] text-white text-xs font-semibold shadow-subtle transition-colors disabled:opacity-50"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add (${itemTotal.toFixed(2)})</span>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
