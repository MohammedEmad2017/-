import React, { useState } from 'react';
import { UserSession, Language } from '../types';
import { Home, Compass, User, LogOut, ChevronDown, RefreshCw, Languages, Heart, LayoutDashboard, PlusCircle } from 'lucide-react';

interface NavbarProps {
  currentView: 'home' | 'explorer' | 'dashboard';
  setView: (view: 'home' | 'explorer' | 'dashboard') => void;
  session: UserSession;
  setSession: (session: UserSession) => void;
  lang: Language;
  setLang: (lang: Language) => void;
}

export default function Navbar({
  currentView,
  setView,
  session,
  setSession,
  lang,
  setLang,
}: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleRole = () => {
    const newRole = session.role === 'agent' ? 'buyer' : 'agent';
    const updatedSession: UserSession = {
      ...session,
      role: newRole,
      // If switching to agent, name them as an agent, otherwise buyer
      name: newRole === 'agent' ? 'أحمد الشناوي (مطور)' : 'كريم محمود',
      email: newRole === 'agent' ? 'shennawy@ewan.com' : 'karim@gmail.com',
    };
    setSession(updatedSession);
    localStorage.setItem('real_estate_platform_session', JSON.stringify(updatedSession));
    setDropdownOpen(false);
  };

  const isRtl = lang === 'ar';

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-gray-100 shadow-xs px-4 py-3 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setView('home')} 
          className="flex items-center gap-2 cursor-pointer group"
          id="nav-logo"
        >
          <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center font-bold text-lg tracking-wider transition-all duration-300 group-hover:scale-105 shadow-md">
            E
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg text-gray-900 tracking-tight leading-none">
              {isRtl ? 'إيوان العقارية' : 'EWAN Luxury'}
            </span>
            <span className="text-[10px] text-gray-500 font-sans tracking-wide leading-none mt-1">
              {isRtl ? 'منصة عقارية متكاملة' : 'Integrated Real Estate'}
            </span>
          </div>
        </div>

        {/* Navigation Menus */}
        <div className="hidden md:flex items-center gap-1 bg-gray-100/70 p-1 rounded-xl">
          <button
            onClick={() => setView('home')}
            id="nav-link-home"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
              currentView === 'home'
                ? 'bg-white text-black shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-white/40'
            }`}
          >
            <Home size={15} />
            <span>{isRtl ? 'الرئيسية' : 'Home'}</span>
          </button>
          
          <button
            onClick={() => setView('explorer')}
            id="nav-link-explore"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
              currentView === 'explorer'
                ? 'bg-white text-black shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-white/40'
            }`}
          >
            <Compass size={15} />
            <span>{isRtl ? 'استكشاف العقارات' : 'Explore Properties'}</span>
          </button>
          
          <button
            onClick={() => setView('dashboard')}
            id="nav-link-dashboard"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
              currentView === 'dashboard'
                ? 'bg-white text-black shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-white/40'
            }`}
          >
            <LayoutDashboard size={15} />
            <span>
              {session.role === 'agent' 
                ? (isRtl ? 'لوحة المطور/الوكيل' : 'Agent Dashboard') 
                : (isRtl ? 'قائمة المفضلة' : 'My Favorites')
              }
            </span>
          </button>
        </div>

        {/* Right Side Utility Controls */}
        <div className="flex items-center gap-3">
          
          {/* Mobile view buttons for quick navigation */}
          <div className="flex md:hidden items-center gap-1">
            <button
              onClick={() => setView('explorer')}
              title={isRtl ? 'استكشاف' : 'Explore'}
              className={`p-2 rounded-lg ${currentView === 'explorer' ? 'bg-black text-white' : 'text-gray-600 bg-gray-100'}`}
            >
              <Compass size={18} />
            </button>
            <button
              onClick={() => setView('dashboard')}
              title={isRtl ? 'المفضلة والتحكم' : 'Dashboard'}
              className={`p-2 rounded-lg ${currentView === 'dashboard' ? 'bg-black text-white' : 'text-gray-600 bg-gray-100'}`}
            >
              <User size={18} />
            </button>
          </div>

          {/* Bilingual Language Switcher */}
          <button
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            id="lang-switcher"
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors shadow-2xs"
          >
            <Languages size={14} className="text-gray-400" />
            <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
          </button>

          {/* User Session Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              id="user-profile-btn"
              className="flex items-center gap-2 p-1 md:px-3 md:py-1.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-all text-sm font-medium shadow-2xs"
            >
              <div className="w-7 h-7 bg-amber-100 text-amber-800 rounded-lg flex items-center justify-center font-bold text-xs uppercase shadow-2xs">
                {session.name.charAt(0)}
              </div>
              <div className="hidden lg:flex flex-col items-start leading-none text-left">
                <span className="text-xs text-gray-900 font-semibold">{session.name}</span>
                <span className="text-[10px] text-gray-400 mt-0.5">
                  {session.role === 'agent' ? (isRtl ? 'وكيل عقاري' : 'Agent') : (isRtl ? 'مشتري' : 'Buyer')}
                </span>
              </div>
              <ChevronDown size={14} className="text-gray-400" />
            </button>

            {dropdownOpen && (
              <>
                {/* Backdrop overlay to close */}
                <div className="fixed inset-0 z-30" onClick={() => setDropdownOpen(false)} />
                
                <div 
                  className={`absolute z-40 mt-2 w-56 rounded-2xl bg-white p-2 shadow-xl border border-gray-100 animate-in fade-in slide-in-from-top-1 duration-200 ${
                    isRtl ? 'left-0 origin-top-left' : 'right-0 origin-top-right'
                  }`}
                >
                  <div className="px-3 py-2 border-b border-gray-100 mb-1">
                    <p className="text-xs text-gray-400 font-sans">{isRtl ? 'الحساب الحالي' : 'Logged In As'}</p>
                    <p className="text-sm font-semibold text-gray-900 mt-0.5">{session.name}</p>
                    <p className="text-xs text-gray-500 truncate mt-0.5">{session.email}</p>
                  </div>

                  {/* Toggle Role Demo Switcher */}
                  <button
                    onClick={toggleRole}
                    id="btn-switch-role"
                    className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs text-amber-900 font-semibold bg-amber-50 hover:bg-amber-100 transition-colors mb-1 text-right"
                  >
                    <RefreshCw size={13} className="text-amber-700 animate-spin-hover" />
                    <span className="flex-1 text-start">
                      {isRtl 
                        ? `التبديل إلى دور: ${session.role === 'agent' ? 'مشتري' : 'وكيل عقاري'}` 
                        : `Switch to: ${session.role === 'agent' ? 'Buyer' : 'Agent'}`
                      }
                    </span>
                  </button>

                  <button
                    onClick={() => { setView('dashboard'); setDropdownOpen(false); }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-700 hover:bg-gray-50 transition-colors text-right"
                  >
                    {session.role === 'agent' ? <PlusCircle size={14} /> : <Heart size={14} />}
                    <span className="flex-1 text-start">
                      {session.role === 'agent' 
                        ? (isRtl ? 'إضافة عقار جديد' : 'Add Property') 
                        : (isRtl ? 'عقاراتي المفضلة' : 'My Saved Homes')
                      }
                    </span>
                  </button>

                  <div className="border-t border-gray-100 my-1"></div>

                  <button
                    onClick={() => {
                      localStorage.removeItem('real_estate_platform_session');
                      window.location.reload();
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-red-600 hover:bg-red-50 transition-colors text-right"
                  >
                    <LogOut size={14} />
                    <span className="flex-1 text-start">{isRtl ? 'إعادة ضبط المحاكاة' : 'Reset Simulation'}</span>
                  </button>
                </div>
              </>
            )}
          </div>

        </div>

      </div>
    </nav>
  );
}
