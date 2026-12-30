import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  Product, 
  CartItem, 
  SpendingRules, 
  OrderReceipt, 
  PayPalConfig 
} from '../types';
import { 
  fetchSpendingRules, 
  fetchPayPalConfig, 
  fetchOrders 
} from '../services/api';

export type AppTab = 
  | 'landing' 
  | 'overview'
  | 'catalog' 
  | 'assistant' 
  | 'compare' 
  | 'rules' 
  | 'cart' 
  | 'receipts';

interface AppContextType {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  spendingRules: SpendingRules | null;
  refreshSpendingRules: () => Promise<void>;
  paypalConfig: PayPalConfig | null;
  refreshPayPalConfig: () => Promise<void>;
  orders: OrderReceipt[];
  refreshOrders: () => Promise<void>;
  comparisonProductIds: string[];
  addToComparison: (productId: string) => void;
  removeFromComparison: (productId: string) => void;
  clearComparison: () => void;
  selectedOrderModal: OrderReceipt | null;
  setSelectedOrderModal: (order: OrderReceipt | null) => void;
  notification: { message: string; type: 'success' | 'warning' | 'info' } | null;
  showNotification: (message: string, type?: 'success' | 'warning' | 'info') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<AppTab>('landing');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('paypilot_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [spendingRules, setSpendingRules] = useState<SpendingRules | null>(null);
  const [paypalConfig, setPaypalConfig] = useState<PayPalConfig | null>(null);
  const [orders, setOrders] = useState<OrderReceipt[]>([]);
  const [comparisonProductIds, setComparisonProductIds] = useState<string[]>(['prod-dev-01', 'prod-dev-02']);
  const [selectedOrderModal, setSelectedOrderModal] = useState<OrderReceipt | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'warning' | 'info' } | null>(null);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('paypilot_cart', JSON.stringify(cart));
    } catch (e) {
      console.warn('Cart persistence error:', e);
    }
  }, [cart]);

  // Initial load of rules, config, orders
  useEffect(() => {
    refreshSpendingRules();
    refreshPayPalConfig();
    refreshOrders();
  }, []);

  const refreshSpendingRules = async () => {
    try {
      const rules = await fetchSpendingRules();
      setSpendingRules(rules);
    } catch (err) {
      console.error('Failed to load rules:', err);
    }
  };

  const refreshPayPalConfig = async () => {
    try {
      const config = await fetchPayPalConfig();
      setPaypalConfig(config);
    } catch (err) {
      console.error('Failed to load PayPal config:', err);
    }
  };

  const refreshOrders = async () => {
    try {
      const res = await fetchOrders();
      setOrders(res.orders);
    } catch (err) {
      console.error('Failed to load orders:', err);
    }
  };

  const showNotification = (message: string, type: 'success' | 'warning' | 'info' = 'info') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification((curr) => (curr?.message === message ? null : curr));
    }, 4000);
  };

  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showNotification(`Added "${product.name}" to cart`, 'success');
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showNotification('Item removed from cart', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const addToComparison = (productId: string) => {
    setComparisonProductIds((prev) => {
      if (prev.includes(productId)) return prev;
      if (prev.length >= 3) {
        showNotification('Comparison limited to 3 items at once', 'warning');
        return prev;
      }
      showNotification('Added to AI Comparison Studio', 'info');
      return [...prev, productId];
    });
  };

  const removeFromComparison = (productId: string) => {
    setComparisonProductIds((prev) => prev.filter((id) => id !== productId));
  };

  const clearComparison = () => {
    setComparisonProductIds([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        cart,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        spendingRules,
        refreshSpendingRules,
        paypalConfig,
        refreshPayPalConfig,
        orders,
        refreshOrders,
        comparisonProductIds,
        addToComparison,
        removeFromComparison,
        clearComparison,
        selectedOrderModal,
        setSelectedOrderModal,
        notification,
        showNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
