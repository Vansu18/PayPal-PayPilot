import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Sparkles, 
  ShoppingBag, 
  Star, 
  X, 
  ChevronRight, 
  ShieldCheck,
  Scale
} from 'lucide-react';
import { Product, ProductCategory } from '../../types';
import { fetchProducts } from '../../services/api';
import { useApp } from '../../context/AppContext';
import { ProductModal } from './ProductModal';

export const ProductCatalog: React.FC = () => {
  const { 
    addToCart, 
    comparisonProductIds, 
    addToComparison, 
    removeFromComparison, 
    setActiveTab,
    spendingRules 
  } = useApp();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<number>(1500);
  const [sortBy, setSortBy] = useState<string>('value');
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);

  const categories: (ProductCategory | 'All')[] = [
    'All',
    'Developer Gear',
    'Audio & Sound',
    'Ergonomics',
    'Smart Productivity',
  ];

  useEffect(() => {
    loadProducts();
  }, [selectedCategory, searchTerm, maxPrice, sortBy]);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await fetchProducts({
        category: selectedCategory,
        search: searchTerm,
        maxPrice,
        sort: sortBy,
      });
      setProducts(data.products);
    } catch (err) {
      console.error('Failed to load products:', err);
    } finally {
      setLoading(false);
    }
  };

  const singleItemLimit = spendingRules?.maxSingleTransaction || 500;

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DFE7F1]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#003087] font-semibold">
              Verified Hardware Catalog
            </span>
            <span className="text-xs text-[#DFE7F1]">•</span>
            <span className="text-[11px] font-mono text-[#536782]">
              {products.length} Products
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#092C65] tracking-tight">
            Developer & Workplace Equipment
          </h1>
          <p className="text-xs text-[#536782] mt-1">
            Pre-audited hardware with built-in value scoring and spending rule compliance tracking.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('assistant')}
          className="self-start md:self-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-[#F4F7FD] border border-[#DFE7F1] hover:border-[#CCD8E6] text-[#003087] text-xs font-semibold shadow-subtle transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Ask AI Agent to Sift Catalog</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Filter and Search Bar Controls */}
      <div className="p-4 rounded-2xl bg-white border border-[#DFE7F1] shadow-card space-y-4">
        
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-[#003087] text-white shadow-sm'
                  : 'bg-[#F4F7FD] text-[#536782] hover:text-[#092C65] hover:bg-[#EBF2FA] border border-[#DFE7F1]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search, Price, Sort Controls Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-3 border-t border-[#DFE7F1]">
          
          {/* Search box */}
          <div className="md:col-span-6 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7E92AB]" />
            <input
              type="text"
              placeholder="Search keyboards, 4K monitors, noise-canceling headphones..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-8 py-2 bg-[#F4F7FD] border border-[#DFE7F1] rounded-xl text-xs text-[#092C65] placeholder-[#7E92AB] focus:outline-none focus:border-[#003087] transition-colors"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7E92AB] hover:text-[#092C65]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Price slider */}
          <div className="md:col-span-3 flex items-center gap-2 bg-[#F4F7FD] px-3 py-2 border border-[#DFE7F1] rounded-xl">
            <span className="text-[11px] font-mono text-[#536782] shrink-0">Max ${maxPrice}</span>
            <input
              type="range"
              min="50"
              max="1500"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#003087] cursor-pointer h-1.5 bg-[#DFE7F1] rounded-lg"
            />
          </div>

          {/* Sort dropdown */}
          <div className="md:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full py-2 px-3 bg-[#F4F7FD] border border-[#DFE7F1] rounded-xl text-xs text-[#092C65] focus:outline-none focus:border-[#003087]"
            >
              <option value="value">Sort: PayPilot Value Score</option>
              <option value="rating">Sort: Highest Rating</option>
              <option value="price-asc">Sort: Price Low to High</option>
              <option value="price-desc">Sort: Price High to Low</option>
            </select>
          </div>

        </div>

      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="w-6 h-6 border-2 border-[#003087] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs font-mono text-[#536782]">Loading catalog products...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="py-20 text-center rounded-2xl bg-white border border-[#DFE7F1]">
          <Search className="w-8 h-8 text-[#7E92AB] mx-auto mb-3" />
          <p className="text-sm font-semibold text-[#092C65]">No products found</p>
          <p className="text-xs text-[#536782] mt-1">Try widening your price range or adjusting search keywords.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            const isCompared = comparisonProductIds.includes(product.id);
            const exceedsSingleLimit = product.price > singleItemLimit;

            return (
              <div
                key={product.id}
                className="group flex flex-col justify-between rounded-2xl bg-white border border-[#DFE7F1] hover:border-[#CCD8E6] transition-all duration-200 overflow-hidden shadow-subtle hover:shadow-card"
              >
                <div>
                  
                  {/* Image container */}
                  <div 
                    onClick={() => setSelectedProductForModal(product)}
                    className="relative h-48 bg-[#F4F7FD] overflow-hidden cursor-pointer border-b border-[#DFE7F1]"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />

                    {/* Value Badge */}
                    <div className="absolute top-2.5 left-2.5">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-white/95 backdrop-blur-sm text-[#003087] border border-[#DFE7F1] shadow-subtle">
                        {product.valueScore}/100 Value
                      </span>
                    </div>

                    {/* Policy Tag */}
                    <div className="absolute top-2.5 right-2.5">
                      {exceedsSingleLimit ? (
                        <span 
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-[#FEF3C7]/95 backdrop-blur-sm text-[#B45309] border border-[#B45309]/30 shadow-subtle"
                          title={`Exceeds $${singleItemLimit} standard limit. Requires explicit approval.`}
                        >
                          Approval Req.
                        </span>
                      ) : (
                        <span 
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-[#E6F7F1]/95 backdrop-blur-sm text-[#0D7856] border border-[#0D7856]/20 shadow-subtle"
                          title="Within spending rules limit"
                        >
                          Policy OK
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-4">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#7E92AB] mb-1">
                      <span>{product.brand}</span>
                      <span className="text-[#003087] font-semibold">{product.category}</span>
                    </div>

                    <h3 
                      onClick={() => setSelectedProductForModal(product)}
                      className="font-bold text-xs text-[#092C65] group-hover:text-[#003087] transition-colors line-clamp-2 cursor-pointer mb-2"
                    >
                      {product.name}
                    </h3>

                    {/* Rating & Stock */}
                    <div className="flex items-center justify-between text-xs mb-3">
                      <div className="flex items-center text-[#B45309] text-xs">
                        <Star className="w-3.5 h-3.5 fill-[#B45309] mr-1" />
                        <span className="font-semibold">{product.rating}</span>
                        <span className="text-[#7E92AB] ml-1">({product.reviewsCount})</span>
                      </div>
                      <span className={`text-[11px] font-medium ${product.inStock ? 'text-[#0D7856]' : 'text-[#BE123C]'}`}>
                        {product.inStock ? `${product.stockCount} in stock` : 'Out of stock'}
                      </span>
                    </div>

                    {/* Summary */}
                    <p className="text-[11px] text-[#536782] line-clamp-2 leading-relaxed mb-2">
                      {product.summary}
                    </p>

                  </div>

                </div>

                {/* Footer Price & Actions */}
                <div className="p-4 pt-0 border-t border-[#DFE7F1] mt-2">
                  <div className="flex items-baseline justify-between mb-3 pt-3">
                    <span className="text-base font-bold font-mono text-[#092C65]">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className="text-xs font-mono text-[#7E92AB] line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        if (isCompared) {
                          removeFromComparison(product.id);
                        } else {
                          addToComparison(product.id);
                        }
                      }}
                      className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl text-xs font-semibold border transition-all ${
                        isCompared
                          ? 'bg-[#EBF2FA] text-[#003087] border-[#003087]/30'
                          : 'bg-[#F4F7FD] hover:bg-[#EBF2FA] text-[#536782] border-[#DFE7F1]'
                      }`}
                    >
                      <Scale className="w-3 h-3 text-[#536782]" />
                      <span>{isCompared ? 'Compared' : 'Compare'}</span>
                    </button>

                    <button
                      onClick={() => addToCart(product, 1)}
                      disabled={!product.inStock}
                      className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl bg-[#003087] hover:bg-[#092C65] text-white font-semibold text-xs transition-colors shadow-subtle disabled:opacity-50"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>Add</span>
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Floating Comparison Tray */}
      {comparisonProductIds.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-[#DFE7F1] shadow-dropdown animate-in slide-in-from-bottom-3">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-[#003087]" />
            <span className="text-xs font-mono text-[#092C65] font-semibold">
              {comparisonProductIds.length} item{comparisonProductIds.length > 1 ? 's' : ''} staged for comparison
            </span>
          </div>

          <button
            onClick={() => setActiveTab('compare')}
            className="flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#003087] hover:bg-[#092C65] text-white text-xs font-semibold shadow-subtle transition-colors"
          >
            <span>Open Studio</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Modal */}
      <ProductModal
        product={selectedProductForModal}
        onClose={() => setSelectedProductForModal(null)}
      />

    </div>
  );
};
