import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Check, 
  X, 
  ShoppingBag, 
  Scale, 
  Sparkles 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { compareProducts, fetchProducts } from '../../services/api';
import { Product, ComparisonResponse } from '../../types';

export const ComparisonStudio: React.FC = () => {
  const { 
    comparisonProductIds, 
    removeFromComparison, 
    addToCart, 
    setActiveTab 
  } = useApp();

  const [comparisonData, setComparisonData] = useState<ComparisonResponse | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadAllProducts();
  }, []);

  useEffect(() => {
    if (comparisonProductIds.length > 0) {
      runComparison(comparisonProductIds);
    } else {
      setLoading(false);
    }
  }, [comparisonProductIds]);

  const loadAllProducts = async () => {
    try {
      const res = await fetchProducts();
      setAllProducts(res.products);
    } catch (err) {
      console.error('Failed to load all products:', err);
    }
  };

  const runComparison = async (ids: string[]) => {
    setLoading(true);
    try {
      const res = await compareProducts(ids);
      setComparisonData(res);
    } catch (err) {
      console.error('Failed to run comparison:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="w-6 h-6 border-2 border-[#003087] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-xs font-mono text-[#536782]">
          Evaluating comparative specifications & value metrics...
        </p>
      </div>
    );
  }

  if (!comparisonData || comparisonData.products.length < 2) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="p-8 rounded-3xl bg-white border border-[#DFE7F1] shadow-card">
          <Scale className="w-8 h-8 text-[#003087] mx-auto mb-3" />
          <h2 className="text-lg font-bold text-[#092C65] mb-1.5">
            Comparison Studio Empty
          </h2>
          <p className="text-xs text-[#536782] max-w-sm mx-auto mb-6">
            Stage 2 or more products from the catalog to inspect side-by-side specs, pros, and trade-off verdicts.
          </p>
          <button
            onClick={() => setActiveTab('catalog')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#003087] hover:bg-[#092C65] text-white font-semibold text-xs shadow-sm transition-colors"
          >
            <span>Browse Catalog</span>
          </button>
        </div>
      </div>
    );
  }

  const { products, verdict, comparisonMatrix, recommendationReason } = comparisonData;

  const bestOverallProd = products.find((p) => p.id === verdict.bestOverallId) || products[0];
  const bestValueProd = products.find((p) => p.id === verdict.bestValueId) || products[1];

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 space-y-8">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#DFE7F1]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#003087] font-semibold">
              Decision Intelligence
            </span>
            <span className="text-xs text-[#DFE7F1]">•</span>
            <span className="text-[11px] font-mono text-[#536782]">
              {products.length} Products Analyzed
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#092C65] tracking-tight">
            Side-by-Side Product Comparison
          </h1>
        </div>

        <button
          onClick={() => setActiveTab('catalog')}
          className="self-start md:self-auto text-xs px-3.5 py-2 rounded-xl bg-white hover:bg-[#F4F7FD] border border-[#DFE7F1] hover:border-[#CCD8E6] text-[#092C65] font-semibold shadow-subtle transition-colors"
        >
          + Add Another Product from Catalog
        </button>
      </div>

      {/* AI Executive Verdict Banner */}
      <div className="p-6 rounded-3xl bg-white border border-[#DFE7F1] shadow-card space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-[#EBF2FA] text-[#003087]">
            <Trophy className="w-4 h-4" />
          </div>
          <h2 className="font-bold text-sm text-[#092C65]">
            AI Executive Verdict & Recommendation
          </h2>
        </div>

        <p className="text-xs text-[#092C65] leading-relaxed max-w-3xl">
          {verdict.summary}
        </p>

        <div className="p-3.5 rounded-xl bg-[#F4F7FD] border border-[#DFE7F1] text-xs text-[#536782] leading-relaxed flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-[#003087] shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#092C65]">Trade-off Rationale: </strong>
            {recommendationReason}
          </div>
        </div>

        {/* Winner Callout Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-[#F4F7FD] border border-[#DFE7F1] flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase text-[#003087] font-bold block mb-0.5">
                Best Overall Performance
              </span>
              <span className="font-bold text-xs text-[#092C65]">{bestOverallProd.name}</span>
            </div>
            <button
              onClick={() => addToCart(bestOverallProd, 1)}
              className="px-3.5 py-1.5 rounded-xl bg-[#003087] hover:bg-[#092C65] text-white font-semibold text-xs shadow-subtle transition-colors"
            >
              Add (${bestOverallProd.price.toFixed(2)})
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-[#F4F7FD] border border-[#DFE7F1] flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase text-[#1769AA] font-bold block mb-0.5">
                Best Value for Money
              </span>
              <span className="font-bold text-xs text-[#092C65]">{bestValueProd.name}</span>
            </div>
            <button
              onClick={() => addToCart(bestValueProd, 1)}
              className="px-3.5 py-1.5 rounded-xl bg-[#1769AA] hover:bg-[#092C65] text-white font-semibold text-xs shadow-subtle transition-colors"
            >
              Add (${bestValueProd.price.toFixed(2)})
            </button>
          </div>
        </div>
      </div>

      {/* Comparison Grid Table */}
      <div className="overflow-x-auto rounded-3xl border border-[#DFE7F1] bg-white shadow-card">
        <table className="w-full text-left border-collapse text-xs">
          
          {/* Header Row: Products */}
          <thead>
            <tr className="border-b border-[#DFE7F1] bg-[#F4F7FD]">
              <th className="p-4 w-48 text-[#7E92AB] font-mono text-[11px] uppercase tracking-wider">
                Specification
              </th>
              {products.map((prod) => (
                <th key={prod.id} className="p-4 min-w-[240px] align-top">
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono text-[#003087] font-semibold">
                          {prod.category}
                        </span>
                        <button
                          onClick={() => removeFromComparison(prod.id)}
                          className="p-1 rounded-md hover:bg-[#EBF2FA] text-[#7E92AB] hover:text-[#092C65] transition-colors"
                          title="Remove from comparison"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="h-28 rounded-xl bg-white border border-[#DFE7F1] overflow-hidden mb-2">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <h4 className="font-bold text-[#092C65] text-xs mb-1 line-clamp-2">
                        {prod.name}
                      </h4>
                      <div className="text-sm font-bold font-mono text-[#092C65] mb-3">
                        ${prod.price.toFixed(2)}
                      </div>
                    </div>

                    <button
                      onClick={() => addToCart(prod, 1)}
                      className="w-full py-2 px-3 rounded-xl bg-[#003087] hover:bg-[#092C65] text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-subtle transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Select This Option</span>
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Matrix Rows */}
          <tbody className="divide-y divide-[#DFE7F1]">
            {comparisonMatrix.map((row, idx) => (
              <tr key={idx} className="hover:bg-[#F4F7FD]/60 transition-colors">
                <td className="p-3.5 font-mono text-[11px] font-semibold text-[#536782] bg-[#F4F7FD]/40">
                  {row.metric}
                </td>
                {products.map((prod) => {
                  const val = row.values[prod.id] || '—';
                  const isWinner = row.winnerId === prod.id;

                  return (
                    <td
                      key={prod.id}
                      className={`p-3.5 text-xs ${
                        isWinner
                          ? 'text-[#003087] font-bold bg-[#EBF2FA]/40'
                          : 'text-[#092C65]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        {isWinner && <Check className="w-3.5 h-3.5 text-[#003087] shrink-0" />}
                        <span>{val}</span>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}

            {/* Pros Row */}
            <tr className="hover:bg-[#F4F7FD]/60">
              <td className="p-3.5 font-mono text-[11px] font-bold text-[#0D7856] bg-[#F4F7FD]/40 align-top">
                Key Pros
              </td>
              {products.map((prod) => (
                <td key={prod.id} className="p-3.5 align-top">
                  <ul className="space-y-1.5">
                    {prod.pros.map((pro, pidx) => (
                      <li key={pidx} className="flex items-start gap-1.5 text-[11px] text-[#092C65]">
                        <Check className="w-3 h-3 text-[#0D7856] shrink-0 mt-0.5" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>

            {/* Cons Row */}
            <tr className="hover:bg-[#F4F7FD]/60">
              <td className="p-3.5 font-mono text-[11px] font-bold text-[#BE123C] bg-[#F4F7FD]/40 align-top">
                Trade-offs
              </td>
              {products.map((prod) => (
                <td key={prod.id} className="p-3.5 align-top">
                  <ul className="space-y-1.5">
                    {prod.cons.map((con, cidx) => (
                      <li key={cidx} className="flex items-start gap-1.5 text-[11px] text-[#536782]">
                        <X className="w-3 h-3 text-[#BE123C] shrink-0 mt-0.5" />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>

          </tbody>

        </table>
      </div>

    </div>
  );
};
