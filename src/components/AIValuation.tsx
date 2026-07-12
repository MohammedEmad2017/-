import React, { useState } from 'react';
import { Sparkles, TrendingUp, Landmark, Percent, RefreshCw, AlertCircle, FileText, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';

interface AIValuationProps {
  propertyId: string;
  price: number;
  lang: Language;
}

interface EvaluationReport {
  rating: string;
  yieldRate: string;
  growthRate: string;
  analysis: string;
  simulated?: boolean;
}

export default function AIValuation({ propertyId, price, lang }: AIValuationProps) {
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<EvaluationReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isRtl = lang === 'ar';

  const handleGenerateReport = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/evaluate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          propertyId,
          language: lang
        })
      });

      if (!response.ok) {
        throw new Error('Failed to reach AI Core');
      }

      const data = await response.json();
      setReport(data);
    } catch (err: any) {
      console.error(err);
      setError(isRtl 
        ? 'حدث خطأ في الاتصال بخوادم التقييم العقاري بالذكاء الاصطناعي.'
        : 'Could not connect to the AI valuation servers.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-zinc-950 to-zinc-900 text-white p-6 rounded-3xl border-2 border-amber-500/20 shadow-xl overflow-hidden relative">
      {/* Background radial glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-5 relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-amber-500/10 rounded-xl border border-amber-500/30 text-amber-500 shadow-sm">
            <Sparkles size={20} className="animate-pulse" />
          </div>
          <div>
            <h3 className="font-display font-black text-base md:text-lg text-white">
              {isRtl ? 'التقييم الاستثماري الذكي (Ewan AI)' : 'Smart AI Investment Report'}
            </h3>
            <span className="text-[10px] text-amber-500/70 font-bold tracking-wider uppercase block">
              {isRtl ? 'تحليلات عقارية معتمدة وفورية' : 'Instant Asset Auditing & Analytics'}
            </span>
          </div>
        </div>

        {report && (
          <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-lg">
            {isRtl ? 'تقرير معتمد' : 'Verified Report'}
          </span>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!report ? (
          // Action CTA Screen
          <motion.div
            key="cta-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-6 relative z-10 flex flex-col items-center justify-center space-y-4"
          >
            <p className="text-xs md:text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
              {isRtl 
                ? 'قم بتوليد تقرير استثماري فوري ومفصل لهذا القصر بضغطة واحدة. يقوم الذكاء الاصطناعي بتحليل الأسعار الإقليمية، وحساب عوائد الإيجار المتوقعة، وتقدير نسبة نمو رأس المال بناءً على المؤشرات السوقية.'
                : 'Generate an instant, deep investment valuation report for this luxury asset. Our AI models analyze district listing indexes, estimate rental yield bounds, and forecast capital growth.'
              }
            </p>

            <button
              onClick={handleGenerateReport}
              disabled={loading}
              className="px-6 py-3.5 bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-600 text-zinc-950 font-black text-sm rounded-2xl flex items-center gap-2.5 transition-all shadow-lg hover:shadow-amber-500/10 active:scale-98 cursor-pointer disabled:pointer-events-none"
            >
              {loading ? (
                <>
                  <RefreshCw size={16} className="animate-spin" />
                  <span>{isRtl ? 'جاري تحليل مؤشرات السوق...' : 'Analyzing Compound Multiples...'}</span>
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  <span>{isRtl ? 'توليد تقرير الاستثمار العقاري الذكي ✨' : 'Generate Smart Investment Assessment ✨'}</span>
                </>
              )}
            </button>

            {error && (
              <div className="text-xs text-red-400 bg-red-950/40 border border-red-500/20 px-3 py-2 rounded-xl flex items-center gap-2">
                <AlertCircle size={14} />
                <span>{error}</span>
              </div>
            )}
          </motion.div>
        ) : (
          // Report display screen
          <motion.div
            key="report-screen"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6 relative z-10"
          >
            {/* Stats Bento Grid */}
            <div className="grid grid-cols-3 gap-4">
              {/* Rating Card */}
              <div className="bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800 flex flex-col items-center justify-center text-center">
                <Landmark size={18} className="text-amber-500 mb-1.5" />
                <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">{isRtl ? 'تصنيف الاستثمار' : 'Grade / Rating'}</span>
                <span className="font-display font-black text-2xl text-amber-400 mt-1">{report.rating}</span>
              </div>

              {/* Yield Card */}
              <div className="bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800 flex flex-col items-center justify-center text-center">
                <Percent size={18} className="text-amber-500 mb-1.5" />
                <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">{isRtl ? 'العائد الإيجاري المتوقع' : 'Rental Yield'}</span>
                <span className="font-display font-black text-lg text-white mt-1.5 leading-none">{report.yieldRate}</span>
              </div>

              {/* Growth Card */}
              <div className="bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800 flex flex-col items-center justify-center text-center">
                <TrendingUp size={18} className="text-amber-500 mb-1.5" />
                <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">{isRtl ? 'النمو الرأسمالي (٥س)' : 'Cap. Growth (5y)'}</span>
                <span className="font-display font-black text-lg text-green-400 mt-1.5 leading-none">{report.growthRate}</span>
              </div>
            </div>

            {/* AI Analysis Paragraph */}
            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-800/80">
              <span className="text-[11px] font-black uppercase text-amber-500 tracking-wider flex items-center gap-1.5 mb-2.5">
                <FileText size={13} />
                <span>{isRtl ? 'التحليل الاستراتيجي الفوري للمستشار:' : 'Strategic Asset Valuation Summary:'}</span>
              </span>
              <p className="text-zinc-300 text-xs md:text-sm leading-relaxed whitespace-pre-line font-medium font-sans">
                {report.analysis}
              </p>
            </div>

            {/* Simulated Notice */}
            {report.simulated && (
              <div className="p-3.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl text-xs flex items-start gap-2.5">
                <AlertCircle size={16} className="shrink-0 mt-0.5 text-amber-500" />
                <span>
                  {isRtl 
                    ? 'هذا التقرير هو محاكاة فاخرة عالية الدقة لمطابقة المواصفات العقارية. يرجى تفعيل مفتاح API في الإعدادات للاستمتاع بتحليلات الذكاء الاصطناعي الكاملة.'
                    : 'This report is a high-fidelity simulated asset valuation. To unlock full real-time market indexing, configure your Gemini API key in Settings.'
                  }
                </span>
              </div>
            )}

            {/* Buttons row */}
            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                onClick={() => setReport(null)}
                className="text-xs font-bold text-zinc-400 hover:text-white px-3 py-1.5 hover:bg-zinc-800 rounded-xl border border-transparent hover:border-zinc-800 transition-all cursor-pointer"
              >
                {isRtl ? 'إعادة توليد التقرير' : 'Reset Analysis'}
              </button>

              <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg">
                <CheckCircle2 size={12} />
                <span>{isRtl ? 'البيانات معتمدة ومحدثة' : 'Indices Up to Date'}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
