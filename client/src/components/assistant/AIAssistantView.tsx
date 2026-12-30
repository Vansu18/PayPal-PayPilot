import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  ShoppingBag, 
  ShieldCheck, 
  RotateCcw,
  User,
  Star,
  Scale,
  CheckCircle2
} from 'lucide-react';
import { queryAssistant, fetchProducts } from '../../services/api';
import { Product, AssistantQueryResponse } from '../../types';
import { useApp } from '../../context/AppContext';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  responsePayload?: AssistantQueryResponse;
  resolvedProducts?: Product[];
}

export const AIAssistantView: React.FC = () => {
  const { 
    addToCart, 
    addToComparison, 
    setActiveTab, 
    cart, 
    spendingRules 
  } = useApp();

  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'assistant',
      text: "Welcome to PayPilot. I am your autonomous shopping and spend intelligence agent.\n\nDescribe the equipment you need, desired specifications, or budget parameters. I will evaluate options against verified catalog metrics, check your company spending rules, and stage items for authorized PayPal checkout.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    'Find noise-canceling headphones for remote focus under $350',
    'I need an ergonomic chair with lumbar support under $500',
    'Mechanical keyboard with hot-swappable switches under $200',
    'Suggest an essential developer desk peripheral kit within budget',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const history = messages.map((m) => ({
        role: m.sender as 'user' | 'assistant',
        content: m.text,
      }));

      const res = await queryAssistant({
        message: query,
        history,
        currentCart: cart,
      });

      let resolvedProducts: Product[] = [];
      if (res.matchedProductIds && res.matchedProductIds.length > 0) {
        const catalogRes = await fetchProducts();
        resolvedProducts = catalogRes.products.filter((p) =>
          res.matchedProductIds.includes(p.id)
        );
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: res.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        responsePayload: res,
        resolvedProducts,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error('AI assistant error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          sender: 'assistant',
          text: `I encountered an issue processing your request: ${err.message || 'Unknown error'}. Please try phrasing differently.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: 'msg-welcome-reset',
        sender: 'assistant',
        text: "Conversation reset. What equipment or hardware tool can I help you source today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 flex flex-col h-[calc(100vh-5rem)]">
      
      {/* Top Banner with Active Limits */}
      <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-[#DFE7F1] shadow-card mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#EBF2FA] border border-[#DFE7F1] flex items-center justify-center text-[#003087]">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-xs text-[#092C65]">PayPilot Shopping Agent</span>
              <span className="px-2 py-0.2 rounded text-[10px] font-mono bg-[#E6F7F1] text-[#0D7856] border border-[#0D7856]/20 font-semibold">
                Gemini Reasoning Active
              </span>
            </div>
            <p className="text-[11px] text-[#536782]">
              Policy limits: ${spendingRules?.maxSingleTransaction || 500} single purchase ceiling • ${spendingRules?.monthlyBudget || 2500} monthly cap
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F7FD] hover:bg-[#EBF2FA] text-[#536782] hover:text-[#092C65] border border-[#DFE7F1] text-xs transition-colors"
          title="Reset conversation"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 pb-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';

          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-7 h-7 rounded-lg bg-[#EBF2FA] border border-[#DFE7F1] flex items-center justify-center text-[#003087] shrink-0 mt-1">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              )}

              <div className={`max-w-2xl flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                
                {/* Bubble */}
                <div
                  className={`p-4 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap shadow-subtle ${
                    isUser
                      ? 'bg-[#092C65] text-white font-medium rounded-tr-none'
                      : 'bg-white text-[#092C65] border border-[#DFE7F1] rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>

                {/* Resolved Product Cards if present */}
                {!isUser && msg.resolvedProducts && msg.resolvedProducts.length > 0 && (
                  <div className="w-full mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {msg.resolvedProducts.map((prod) => (
                      <div
                        key={prod.id}
                        className="p-3.5 rounded-2xl bg-white border border-[#DFE7F1] hover:border-[#CCD8E6] transition-all shadow-subtle flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative h-32 bg-[#F4F7FD] rounded-xl overflow-hidden mb-2.5 border border-[#DFE7F1]">
                            <img
                              src={prod.image}
                              alt={prod.name}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-white/95 backdrop-blur-sm text-[#003087] border border-[#DFE7F1] shadow-subtle">
                              {prod.valueScore}/100 Value
                            </div>
                          </div>

                          <div className="text-[10px] font-mono text-[#7E92AB] mb-0.5">{prod.brand}</div>
                          <h4 className="font-bold text-xs text-[#092C65] line-clamp-1 mb-1">{prod.name}</h4>
                          <div className="text-xs font-mono font-bold text-[#092C65] mb-3">
                            ${prod.price.toFixed(2)}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-[#DFE7F1]">
                          <button
                            onClick={() => {
                              addToComparison(prod.id);
                              setActiveTab('compare');
                            }}
                            className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-[#F4F7FD] hover:bg-[#EBF2FA] border border-[#DFE7F1] text-[11px] font-medium text-[#092C65] transition-colors"
                          >
                            <Scale className="w-3 h-3 text-[#536782]" />
                            <span>Compare</span>
                          </button>
                          <button
                            onClick={() => addToCart(prod, 1)}
                            className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-[#003087] hover:bg-[#092C65] text-white font-semibold text-[11px] shadow-subtle transition-colors"
                          >
                            <ShoppingBag className="w-3 h-3" />
                            <span>Add</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Follow-up Prompts if present */}
                {!isUser && msg.responsePayload?.suggestedPrompts && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {msg.responsePayload.suggestedPrompts.map((p, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(p)}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-white hover:bg-[#F4F7FD] border border-[#DFE7F1] hover:border-[#CCD8E6] text-[#536782] hover:text-[#092C65] transition-colors shadow-subtle"
                      >
                        ↳ {p}
                      </button>
                    ))}
                  </div>
                )}

                <span className="text-[10px] text-[#7E92AB] mt-1 px-1 font-mono">
                  {msg.timestamp}
                </span>

              </div>

              {isUser && (
                <div className="w-7 h-7 rounded-lg bg-[#EBF2FA] border border-[#DFE7F1] flex items-center justify-center text-[#003087] font-bold text-xs shrink-0 mt-1">
                  VS
                </div>
              )}
            </div>
          );
        })}

        {/* Loading Indicator */}
        {loading && (
          <div className="flex gap-3 items-start">
            <div className="w-7 h-7 rounded-lg bg-[#EBF2FA] border border-[#DFE7F1] flex items-center justify-center text-[#003087] shrink-0">
              <Bot className="w-3.5 h-3.5 animate-spin" />
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#DFE7F1] rounded-tl-none flex items-center gap-2 shadow-subtle">
              <div className="w-1.5 h-1.5 rounded-full bg-[#003087] animate-bounce" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#003087] animate-bounce delay-100" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#003087] animate-bounce delay-200" />
              <span className="text-xs text-[#536782] font-mono ml-1">
                Evaluating catalog & spending policies...
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Bar */}
      <div className="py-2 overflow-x-auto no-scrollbar flex items-center gap-2">
        <span className="text-[10px] font-mono uppercase text-[#7E92AB] shrink-0">Prompts:</span>
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(qp)}
            className="text-[11px] px-3 py-1 rounded-xl bg-white hover:bg-[#F4F7FD] border border-[#DFE7F1] hover:border-[#CCD8E6] text-[#536782] hover:text-[#092C65] whitespace-nowrap transition-colors shadow-subtle"
          >
            {qp}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <div className="mt-1">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe what you want to purchase or state a budget constraint..."
            disabled={loading}
            className="flex-1 py-3 px-4 bg-white border border-[#DFE7F1] focus:border-[#003087] rounded-xl text-xs text-[#092C65] placeholder-[#7E92AB] focus:outline-none transition-colors shadow-subtle"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="py-3 px-4 rounded-xl bg-[#003087] hover:bg-[#092C65] disabled:opacity-40 text-white font-semibold text-xs flex items-center gap-1.5 shadow-subtle transition-colors"
          >
            <span>Send</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

    </div>
  );
};
