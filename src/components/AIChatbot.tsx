import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, RefreshCw, AlertCircle, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';

interface AIChatbotProps {
  lang: Language;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function AIChatbot({ lang }: AIChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      role: 'assistant',
      content: lang === 'ar' 
        ? 'مرحباً بك في إيوان للقصور الفاخرة! أنا مستشارك الذكي المدعوم بالذكاء الاصطناعي (Gemini). يمكنني مساعدتك في العثور على القصر أو العقار الفاخر الأنسب لمتطلباتك، تقديم تحليلات إيجارية واستثمارية، ومقارنة الأحياء الفاخرة في مصر. كيف يمكنني مساعدتك اليوم؟'
        : 'Welcome to Ewan Mansions! I am your AI-powered premium real estate advisor. I can help you find your dream luxury asset, calculate estimated rental yields, and compare elite neighborhoods in Egypt. How can I assist you today?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasNewNotice, setHasNewNotice] = useState(true);
  const [showSimulatedAlert, setShowSimulatedAlert] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isRtl = lang === 'ar';

  // Auto-scroll messages to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  // Handle suggested prompt chips
  const suggestionChips = isRtl 
    ? [
        { label: '🔎 فيلا استثمارية بالتجمع', prompt: 'ما هي أفضل فيلا للبيع بالتجمع الخامس تقدم أعلى عائد استثماري؟' },
        { label: '🌊 شاليهات الساحل الشمالي', prompt: 'أريد معرفة تفاصيل الفلل المتوفرة في مراسي الساحل الشمالي وأسعارها' },
        { label: '🌳 قارن بين أحياء الزمالك والمعادي', prompt: 'قارن لي بين مميزات المعادي السرايات والزمالك كأحياء سكنية راقية' },
        { label: '📊 ما هي توقعات العائد الإيجاري للشقق؟', prompt: 'ما هو متوسط العائد الإيجاري لشقة في الزمالك مقارنة بالشيخ زايد؟' }
      ]
    : [
        { label: '🔎 Investment Villa', prompt: 'Which villa in New Cairo offers the best investment potential?' },
        { label: '🌊 Sahel Beachfronts', prompt: 'What luxury chalets/villas do you have in Marassi North Coast?' },
        { label: '🌳 Maadi vs Zamalek', prompt: 'Compare the luxury lifestyle and privacy in Maadi Sarayat and Zamalek.' },
        { label: '📊 Estimated Rental Yields', prompt: 'What is the average rental yield of an apartment in Zamalek?' }
      ];

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    setShowSimulatedAlert(false);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })),
          language: lang
        })
      });

      if (!response.ok) {
        throw new Error('API Request Failed');
      }

      const data = await response.json();
      
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.text
      }]);

      if (data.simulated) {
        setShowSimulatedAlert(true);
      }
    } catch (err) {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: isRtl 
          ? 'عذراً، واجهت مشكلة أثناء محاولة معالجة طلبك العقاري. يرجى إعادة المحاولة لاحقاً.'
          : 'Pardon, I encountered an error while processing your request. Please try again shortly.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-0 sm:inset-x-auto sm:bottom-6 sm:right-6 z-50 font-sans pointer-events-none" dir={isRtl ? 'rtl' : 'ltr'}>
      <AnimatePresence>
        {isOpen ? (
          // Chat Panel
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            id="ai-chatbot-panel"
            className="bg-gradient-to-b from-zinc-950 to-zinc-900 text-white w-full h-screen sm:h-[600px] sm:w-[420px] sm:rounded-3xl border-0 sm:border-2 border-[#fe9a00]/20 shadow-2xl shadow-[#fe9a00]/5 flex flex-col overflow-hidden pointer-events-auto relative"
          >
            {/* Background luxury radial glows */}
            <div className="absolute top-0 right-0 w-36 h-36 bg-[#fe9a00]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/3 left-0 w-36 h-36 bg-[#fe9a00]/5 rounded-full blur-3xl pointer-events-none" />

            {/* Header */}
            <div className="p-5 bg-zinc-900/90 backdrop-blur-md border-b border-zinc-800/80 flex items-center justify-between relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#fe9a00] to-amber-600 rounded-xl flex items-center justify-center text-zinc-950 font-black relative shadow-lg shadow-[#fe9a00]/20">
                  <Sparkles size={20} className="animate-pulse text-zinc-950" />
                  <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-zinc-900" />
                </div>
                <div>
                  <h3 className="font-display font-black text-sm md:text-base text-white tracking-wide">
                    {isRtl ? 'مستشار إيوان العقاري الذكي' : 'Ewan AI Real Estate Advisor'}
                  </h3>
                  <span className="text-[10px] text-[#fe9a00] font-bold tracking-widest uppercase block">
                    {isRtl ? 'مدعوم بالذكاء الاصطناعي الفاخر' : 'Premium AI Core'}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-zinc-800/80 text-gray-400 hover:text-white rounded-xl transition-all cursor-pointer border border-transparent hover:border-zinc-700/50"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin scrollbar-thumb-zinc-800 relative z-10 bg-zinc-950/20">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3.5 text-sm leading-relaxed shadow-md transition-all ${
                      msg.role === 'user'
                        ? 'bg-[#fe9a00] text-zinc-950 font-semibold rounded-tr-xs shadow-[#fe9a00]/20'
                        : 'bg-zinc-900/90 text-zinc-100 border border-zinc-800/80 rounded-tl-xs'
                    }`}
                  >
                    <p className="whitespace-pre-line font-medium font-sans">{msg.content}</p>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-zinc-900/90 text-zinc-300 border border-zinc-800/80 rounded-2xl rounded-tl-xs px-4 py-3.5 text-xs md:text-sm flex items-center gap-3 shadow-md">
                    <RefreshCw size={14} className="animate-spin text-[#fe9a00]" />
                    <span className="font-medium">{isRtl ? 'جاري تحليل مؤشرات السوق العقاري الفاخر...' : 'Analyzing premium portfolios...'}</span>
                  </div>
                </div>
              )}

              {showSimulatedAlert && (
                <div className="p-3.5 bg-[#fe9a00]/10 border border-[#fe9a00]/20 text-amber-400 rounded-xl text-xs flex items-start gap-2.5">
                  <AlertCircle size={16} className="shrink-0 mt-0.5 text-[#fe9a00]" />
                  <span>
                    {isRtl 
                      ? 'تم الاستجابة بنموذج محاكاة فاخر. يمكنك إدخال رمز GEMINI_API_KEY في الإعدادات لتفعيل الذكاء الاصطناعي المباشر.'
                      : 'Responding in high-fidelity preview. Configure GEMINI_API_KEY in Settings to unlock the live AI engine.'
                    }
                  </span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions list */}
            <div className="px-5 py-3 border-t border-zinc-900 bg-zinc-900/60 relative z-10">
              <span className="text-[10px] text-[#fe9a00]/80 font-black uppercase tracking-wider block mb-2.5">
                {isRtl ? 'اقتراحات الأسئلة الشائعة والتحليلات:' : 'Suggested Inquiries & Analysis:'}
              </span>
              <div className="flex flex-nowrap overflow-x-auto gap-2 pb-1.5 scrollbar-thin scrollbar-thumb-zinc-800/50 scrollbar-track-transparent">
                {suggestionChips.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(chip.prompt)}
                    className="text-[11px] font-bold bg-zinc-900 hover:bg-zinc-850 text-zinc-300 hover:text-white px-3.5 py-2 rounded-xl border border-zinc-800 hover:border-[#fe9a00]/20 transition-all text-right shrink-0 cursor-pointer active:scale-97"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-4 bg-zinc-900/90 border-t border-zinc-800/80 flex items-center gap-2.5 relative z-10"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isRtl ? 'اسأل مستشارك الذكي عن العقارات الفاخرة...' : 'Ask about yields, investment prospects...'}
                className="flex-1 bg-zinc-950 text-white placeholder-zinc-500 px-4.5 py-3.5 rounded-xl text-xs md:text-sm border border-zinc-800/85 focus:outline-hidden focus:border-[#fe9a00]/50 focus:ring-1 focus:ring-[#fe9a00]/20 transition-all"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-3.5 bg-gradient-to-r from-[#fe9a00] to-amber-500 hover:from-[#ffa81a] hover:to-amber-400 text-zinc-950 font-black rounded-xl transition-all shadow-[0_0_15px_rgba(254,154,0,0.6)] hover:shadow-[0_0_25px_rgba(254,154,0,0.95)] hover:scale-105 active:scale-95 disabled:pointer-events-none disabled:opacity-40 disabled:shadow-none shrink-0 cursor-pointer flex items-center justify-center"
              >
                <Send size={16} className="text-zinc-950 stroke-[2.5]" />
              </button>
            </form>
          </motion.div>
        ) : (
          // Floating Button Trigger
          <div className="fixed bottom-6 right-6 pointer-events-auto">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setIsOpen(true);
                setHasNewNotice(false);
              }}
              id="ai-chatbot-trigger"
              className="relative w-14 h-14 bg-zinc-950 border-2 border-[#fe9a00]/50 text-[#fe9a00] rounded-full flex items-center justify-center shadow-2xl shadow-[#fe9a00]/20 hover:border-[#fe9a00] hover:text-[#fe9a00] transition-all cursor-pointer group"
            >
              <div className="absolute inset-0 rounded-full bg-[#fe9a00]/10 animate-ping" />
              <MessageSquare size={24} className="group-hover:rotate-12 transition-transform" />
              
              {hasNewNotice && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#fe9a00] text-[10px] text-zinc-950 font-black shadow-md">
                  1
                </span>
              )}
              
              {/* Tooltip */}
              <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-zinc-950 text-white text-xs font-bold px-3 py-1.5 rounded-xl border border-[#fe9a00]/20 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none shadow-md">
                {isRtl ? 'تحدث مع مستشار إيوان الذكي ✨' : 'Consult Ewan AI Advisor ✨'}
              </div>
            </motion.button>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
