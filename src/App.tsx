import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomeHero from './components/HomeHero';
import Explorer from './components/Explorer';
import Dashboard from './components/Dashboard';
import AIChatbot from './components/AIChatbot';
import { getProperties, getSession, saveSession } from './data';
import { Property, UserSession, Language } from './types';
import { ShieldCheck, Heart, Compass, LayoutDashboard, Sparkles, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [view, setView] = useState<'home' | 'explorer' | 'dashboard'>('home');
  const [lang, setLang] = useState<Language>('ar'); // default is Arabic as shown in reference
  const [properties, setProperties] = useState<Property[]>([]);
  const [session, setSession] = useState<UserSession | null>(null);
  const [searchFilter, setSearchFilter] = useState<{ query: string; type: string }>({ query: '', type: '' });
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // Sync state with local storage on startup
  useEffect(() => {
    setProperties(getProperties());
    setSession(getSession());
  }, []);

  const toggleFavorite = (propertyId: string) => {
    if (!session) return;
    
    let updatedFavs = [...session.favorites];
    if (updatedFavs.includes(propertyId)) {
      updatedFavs = updatedFavs.filter(id => id !== propertyId);
    } else {
      updatedFavs.push(propertyId);
    }

    const updatedSession = { ...session, favorites: updatedFavs };
    setSession(updatedSession);
    saveSession(updatedSession);
  };

  const handleSearch = (filters: { query: string; type: string }) => {
    setSearchFilter(filters);
  };

  if (!session) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
        <div className="animate-pulse text-gray-500 text-sm font-semibold">
          EWAN | جاري تهيئة رصيد البيانات...
        </div>
      </div>
    );
  }

  const isRtl = lang === 'ar';

  return (
    <div 
      className="min-h-screen bg-slate-50/50 flex flex-col font-sans selection:bg-black selection:text-white"
      dir={isRtl ? 'rtl' : 'ltr'}
      id="app-container"
    >
      
      {/* Premium top Navigation bar */}
      <Navbar
        currentView={view}
        setView={(v) => {
          setView(v);
          // When switching back to search list or dashboard, clear active detailed view so it returns to correct list view
          if (v !== 'explorer') {
            setSelectedProperty(null);
          }
        }}
        session={session}
        setSession={setSession}
        lang={lang}
        setLang={setLang}
      />

      {/* Main core pages container with route transitions */}
      <main className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <HomeHero
                properties={properties}
                favorites={session.favorites}
                toggleFavorite={toggleFavorite}
                lang={lang}
                onSearch={handleSearch}
                setView={setView}
                setSelectedProperty={(prop) => {
                  setSelectedProperty(prop);
                  setView('explorer'); // switches and shows full specs right away
                }}
              />
            </motion.div>
          )}

          {view === 'explorer' && (
            <motion.div
              key="explorer-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full flex-1 flex flex-col"
            >
              <Explorer
                properties={properties}
                favorites={session.favorites}
                toggleFavorite={toggleFavorite}
                lang={lang}
                initialQuery={searchFilter.query}
                initialType={searchFilter.type}
                selectedProperty={selectedProperty}
                setSelectedProperty={setSelectedProperty}
              />
            </motion.div>
          )}

          {view === 'dashboard' && (
            <motion.div
              key="dashboard-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <Dashboard
                properties={properties}
                setProperties={setProperties}
                favorites={session.favorites}
                toggleFavorite={toggleFavorite}
                session={session}
                lang={lang}
                setSelectedProperty={setSelectedProperty}
                setView={setView}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Modern, minimalist footer */}
      <footer className="bg-white border-t border-gray-100 py-10 px-4 md:px-8 mt-auto text-center relative z-10 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center font-bold text-sm shadow-xs">E</div>
            <span className="font-display font-bold text-sm text-gray-900">{isRtl ? 'إيوان لخدمات التطوير العقاري الفاخر' : 'Ewan Premium Real Estate'}</span>
          </div>

          <p className="text-[11px] text-gray-400 font-sans tracking-wide">
            &copy; 2026 EWAN Luxury Homes. {isRtl ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </p>

          <div className="flex items-center gap-4 text-xs text-gray-400 font-semibold">
            <button onClick={() => setView('home')} className="hover:text-black transition-colors">{isRtl ? 'الرئيسية' : 'Home'}</button>
            <button onClick={() => setView('explorer')} className="hover:text-black transition-colors">{isRtl ? 'استكشاف العقارات' : 'Explore'}</button>
            <button onClick={() => setView('dashboard')} className="hover:text-black transition-colors">{isRtl ? 'لوحة التحكم' : 'Dashboard'}</button>
          </div>
        </div>
      </footer>

      {/* Floating Real Estate AI Assistant Chatbot */}
      <AIChatbot lang={lang} />

    </div>
  );
}
