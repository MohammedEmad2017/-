import React, { useState, useEffect, useRef } from 'react';
import { Property, Language } from '../types';
import { Search, MapPin, Building, Key, ShieldCheck, ArrowRight, ArrowLeft, Heart, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HomeHeroProps {
  properties: Property[];
  favorites: string[];
  toggleFavorite: (id: string) => void;
  lang: Language;
  onSearch: (filters: { query: string; type: string }) => void;
  setView: (view: 'home' | 'explorer' | 'dashboard') => void;
  setSelectedProperty: (prop: Property) => void;
}

export default function HomeHero({
  properties,
  favorites,
  toggleFavorite,
  lang,
  onSearch,
  setView,
  setSelectedProperty,
}: HomeHeroProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>(''); // empty means all
  const [suggestions, setSuggestions] = useState<{ textAr: string; textEn: string; type: string; count: number }[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionRef = useRef<HTMLDivElement>(null);

  const isRtl = lang === 'ar';

  // Handle autocomplete matching
  useEffect(() => {
    if (searchQuery.trim().length < 1) {
      setSuggestions([]);
      return;
    }

    const query = searchQuery.toLowerCase().trim();
    const tempSuggestions: { textAr: string; textEn: string; type: string; count: number }[] = [];

    // 1. Check districts
    const districts = Array.from(new Set(properties.map(p => p.districtEn.toLowerCase())));
    districts.forEach(dist => {
      if (dist.includes(query)) {
        const matchingProps = properties.filter(p => p.districtEn.toLowerCase() === dist);
        const propAr = matchingProps[0].districtAr;
        const propEn = matchingProps[0].districtEn;
        tempSuggestions.push({
          textAr: `${propAr} (${matchingProps.length} عقار)`,
          textEn: `${propEn} (${matchingProps.length} property)`,
          type: 'district',
          count: matchingProps.length,
        });
      }
    });

    // 2. Check property types
    const types = ['apartment', 'villa', 'office', 'chalet'];
    const typeLabelEn: Record<string, string> = { apartment: 'Apartments', villa: 'Villas', office: 'Offices', chalet: 'Chalets' };
    const typeLabelAr: Record<string, string> = { apartment: 'شقق سكنية', villa: 'فيلات راقية', office: 'مكاتب إدارية', chalet: 'شاليهات صيفية' };
    
    types.forEach(t => {
      if (t.includes(query) || (isRtl && typeLabelAr[t].includes(query)) || (!isRtl && typeLabelEn[t].toLowerCase().includes(query))) {
        const count = properties.filter(p => p.type === t).length;
        if (count > 0) {
          tempSuggestions.push({
            textAr: `${typeLabelAr[t]} (${count})`,
            textEn: `${typeLabelEn[t]} (${count})`,
            type: t,
            count,
          });
        }
      }
    });

    // 3. Add actual titles if query is longer
    if (query.length > 2) {
      properties.forEach(p => {
        if (p.titleEn.toLowerCase().includes(query) || p.titleAr.includes(query)) {
          tempSuggestions.push({
            textAr: p.titleAr,
            textEn: p.titleEn,
            type: 'property',
            count: 1,
          });
        }
      });
    }

    setSuggestions(tempSuggestions.slice(0, 5));
  }, [searchQuery, properties, isRtl]);

  // Click outside suggestion logic
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onSearch({ query: searchQuery, type: selectedType });
    setView('explorer');
  };

  const selectSuggestion = (sug: { textAr: string; textEn: string; type: string }) => {
    let finalQuery = searchQuery;
    let finalType = selectedType;

    // strip out counts
    const cleanText = sug.textEn.split('(')[0].trim();
    const cleanTextAr = sug.textAr.split('(')[0].trim();

    if (sug.type === 'property') {
      // Instead of entering a specific property, find its district so we enter the list of properties in that district/location!
      const matchedProperty = properties.find(p => p.titleEn === cleanText || p.titleAr === cleanTextAr);
      if (matchedProperty) {
        finalQuery = isRtl ? matchedProperty.districtAr : matchedProperty.districtEn;
      } else {
        finalQuery = isRtl ? cleanTextAr : cleanText;
      }
    } else if (sug.type === 'district') {
      const matchedProperty = properties.find(p => p.districtEn === cleanText || p.districtAr === cleanTextAr);
      if (matchedProperty) {
        finalQuery = isRtl ? matchedProperty.districtAr : matchedProperty.districtEn;
      } else {
        finalQuery = isRtl ? cleanTextAr : cleanText;
      }
    } else {
      finalType = sug.type;
      finalQuery = '';
    }

    setSearchQuery(finalQuery);
    setSelectedType(finalType);
    setShowSuggestions(false);
    onSearch({ query: finalQuery, type: finalType });
    setView('explorer');
  };

  // Slider controls for Latest Properties
  const [sliderIndex, setSliderIndex] = useState(0);
  const featuredProperties = properties.filter(p => p.isFeatured).slice(0, 4);

  const nextSlide = () => {
    setSliderIndex((prev) => (prev + 1) % featuredProperties.length);
  };

  const prevSlide = () => {
    setSliderIndex((prev) => (prev - 1 + featuredProperties.length) % featuredProperties.length);
  };

  return (
    <div className="flex flex-col w-full pb-16">
      
      {/* 1. Hero visual block with glassmorphic search widget */}
      <div className="relative w-full h-[520px] md:h-[600px] flex items-center justify-center overflow-hidden">
        {/* Dynamic high quality background photo representing warm quiet luxury */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-10000 scale-105"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=85')" 
          }}
        />
        {/* Soft luxury dark gradient overlay to make text highly legible */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />

        <div className="relative z-10 w-full max-w-4xl px-4 md:px-8 text-center flex flex-col items-center">
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-3 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs md:text-sm font-semibold tracking-wide flex items-center gap-2"
          >
            <ShieldCheck size={14} className="text-amber-400" />
            <span>{isRtl ? 'بوابتك الحصرية للعقارات الأكثر فخامة في مصر' : 'Your Exclusive Gate to Elite Egyptian Real Estate'}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight md:leading-normal drop-shadow-md max-w-3xl"
          >
            {isRtl ? 'ابحث عن عقارك المثالي' : 'Discover Your Perfect Oasis'}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-gray-200 text-sm md:text-lg max-w-2xl mt-4 mb-8 font-sans drop-shadow-xs"
          >
            {isRtl 
              ? 'تصفح تشكيلة من الفيلات الفاخرة والبنتهاوس الفريد في أكثر مناطق مصر تميزاً' 
              : 'Browse our curated collection of signature villas and bespoke penthouses in Egypt’s most prestigious locations.'
            }
          </motion.p>

          {/* Glassmorphic Search Widget */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full max-w-3xl rounded-3xl glass-panel p-4 md:p-6 shadow-2xl relative"
            id="home-search-panel"
          >
            {/* Quick Type Tabs Inside Search Panel */}
            <div className="flex items-center justify-center gap-1.5 md:gap-3 mb-4">
              {[
                { id: '', labelAr: 'الكل', labelEn: 'All Properties' },
                { id: 'apartment', labelAr: 'شقة', labelEn: 'Apartments' },
                { id: 'villa', labelAr: 'فيلا', labelEn: 'Villas' },
                { id: 'chalet', labelAr: 'شاليه', labelEn: 'Chalets' },
                { id: 'office', labelAr: 'مكتب', labelEn: 'Offices' }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setSelectedType(t.id);
                    onSearch({ query: searchQuery, type: t.id });
                    setView('explorer');
                  }}
                  id={`home-tab-${t.id || 'all'}`}
                  className={`px-3 py-1.5 md:px-5 md:py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all duration-300 ${
                    selectedType === t.id
                      ? 'bg-black text-white shadow-md scale-105'
                      : 'bg-white/50 text-gray-700 hover:bg-white hover:text-black'
                  }`}
                >
                  {isRtl ? t.labelAr : t.labelEn}
                </button>
              ))}
            </div>

            {/* Main Form Search Bar with Autocomplete Dropdown */}
            <form onSubmit={handleSearchSubmit} className="relative flex flex-col md:flex-row items-stretch gap-2.5">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  id="home-search-input"
                  placeholder={isRtl ? 'ابحث عن عقار، منطقة، أو رمز بريدي...' : 'Search by area, compound name, neighborhood...'}
                  className="w-full bg-white text-gray-900 pl-11 pr-4 py-4 rounded-2xl border border-gray-100 text-sm md:text-base font-sans outline-hidden focus:ring-2 focus:ring-black/20 focus:border-black transition-all"
                />

                {/* Live Autocomplete suggestions */}
                <AnimatePresence>
                  {showSuggestions && suggestions.length > 0 && (
                    <motion.div
                      ref={suggestionRef}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 text-left overflow-hidden z-20"
                      id="predictive-dropdown"
                    >
                      {suggestions.map((sug, idx) => (
                        <div
                          key={idx}
                          onClick={() => selectSuggestion(sug)}
                          className="px-4 py-3 hover:bg-gray-50 flex items-center gap-3 cursor-pointer transition-colors border-b border-gray-100/50 last:border-0"
                        >
                          <MapPin size={16} className="text-amber-600 shrink-0" />
                          <div className="flex-1 flex justify-between items-center text-sm">
                            <span className="font-medium text-gray-900">
                              {isRtl ? sug.textAr : sug.textEn}
                            </span>
                            <span className="text-xs text-gray-400 capitalize px-2 py-0.5 bg-gray-100 rounded-md">
                              {sug.type}
                            </span>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="submit"
                id="home-search-btn"
                className="bg-black hover:bg-gray-900 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
              >
                <span>{isRtl ? 'بحث ومطابقة' : 'Search & Match'}</span>
                {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
              </button>
            </form>

            {/* Quick recommendations */}
            <div className="flex items-center justify-start gap-2 mt-4 flex-wrap text-left text-xs text-gray-500">
              <span className="font-semibold">{isRtl ? 'الأكثر بحثاً:' : 'Trending Areas:'}</span>
              {['الزمالك', 'التجمع الخامس', 'المعادي', 'مراسي'].map((area, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    setSearchQuery(area);
                    onSearch({ query: area, type: selectedType });
                    setView('explorer');
                  }}
                  className="px-2 py-1 bg-white/40 hover:bg-white rounded-lg text-gray-700 transition-colors"
                >
                  {area}
                </button>
              ))}
            </div>

          </motion.div>

        </div>
      </div>

      {/* 2. Horizontal Property Slider: "Latest Properties" (أحدث العقارات) */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16 w-full">
        <div className="flex items-center justify-between mb-8">
          <div className="flex flex-col">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-900 tracking-tight" id="home-featured-title">
              {isRtl ? 'أحدث العقارات المعروضة' : 'Latest Curated Properties'}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {isRtl ? 'فيلات مميزة وشقق منتقاة بعناية لنمط حياة راقٍ' : 'Hand-selected residences representing the pinnacle of Egyptian architectural beauty.'}
            </p>
          </div>

          {/* Slider buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              id="slider-prev-btn"
              className="p-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-all shadow-2xs hover:scale-105"
              aria-label="Previous property"
            >
              <ArrowLeft size={16} className={isRtl ? 'rotate-180' : ''} />
            </button>
            <button
              onClick={nextSlide}
              id="slider-next-btn"
              className="p-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-all shadow-2xs hover:scale-105"
              aria-label="Next property"
            >
              <ArrowRight size={16} className={isRtl ? 'rotate-180' : ''} />
            </button>
          </div>
        </div>

        {/* Slidable Carousel with Smooth transitions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProperties.map((prop, idx) => {
            const isFav = favorites.includes(prop.id);
            // Carousel circular highlight effect based on active index
            const isHighlighted = idx === sliderIndex;

            return (
              <motion.div
                key={prop.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`group rounded-2xl bg-white border overflow-hidden transition-all duration-300 shadow-xs hover:shadow-lg flex flex-col h-full ${
                  isHighlighted ? 'ring-2 ring-black border-transparent scale-[1.01]' : 'border-gray-100'
                }`}
                id={`featured-card-${prop.id}`}
              >
                {/* Property image container */}
                <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                  <img
                    src={prop.images[0]}
                    alt={isRtl ? prop.titleAr : prop.titleEn}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Badge */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/75 backdrop-blur-md rounded-lg text-[10px] md:text-xs text-white font-semibold capitalize shadow-sm">
                    {isRtl 
                      ? (prop.type === 'apartment' ? 'شقة' : prop.type === 'villa' ? 'فيلا' : prop.type === 'office' ? 'مكتب' : 'شاليه')
                      : prop.type
                    }
                  </span>

                  {/* Favorite Heart Toggle */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(prop.id);
                    }}
                    id={`fav-btn-${prop.id}`}
                    className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-md rounded-full shadow-md text-red-500 hover:scale-110 transition-transform active:scale-95"
                  >
                    <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {/* Info */}
                <div className="p-5 flex flex-col flex-1 text-left justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs md:text-sm mb-2 font-sans text-gray-500">
                      <MapPin size={14} className="text-amber-600" />
                      <span>{isRtl ? prop.locationAr : prop.locationEn}</span>
                    </div>

                    <h3 className="font-display font-black text-gray-950 text-base md:text-lg line-clamp-1 group-hover:text-amber-800 transition-colors">
                      {isRtl ? prop.titleAr : prop.titleEn}
                    </h3>

                    {/* Specifications */}
                    <div className="flex items-center gap-4 text-gray-700 text-sm md:text-base mt-4 border-b border-gray-100 pb-3.5 font-sans">
                      <span className="flex items-center gap-1">
                        <span className="font-black text-gray-950">{prop.bedrooms}</span>
                        <span className="text-gray-500 font-medium">{isRtl ? 'غرف' : 'beds'}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="font-black text-gray-950">{prop.bathrooms}</span>
                        <span className="text-gray-500 font-medium">{isRtl ? 'حمامات' : 'baths'}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="font-black text-gray-950">{prop.area}</span>
                        <span className="text-gray-500 font-medium">{isRtl ? 'م²' : 'm²'}</span>
                      </span>
                    </div>
                  </div>

                  {/* Card bottom: Pricing & CTA */}
                  <div className="flex items-center justify-between mt-5">
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-500 font-sans tracking-wide uppercase font-bold">
                        {isRtl ? 'السعر الكلي' : 'Total Price'}
                      </span>
                      <span className="font-display font-black text-amber-950 text-base md:text-lg tracking-tight">
                        {(prop.price / 1000000).toFixed(1)}M {isRtl ? 'ج.م' : 'EGP'}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedProperty(prop);
                        setView('explorer'); // switches and centers on detail view inside explorer
                      }}
                      id={`view-details-${prop.id}`}
                      className="px-4 py-2 bg-gray-950 hover:bg-black text-white text-sm font-bold rounded-xl transition-all shadow-xs flex items-center gap-1.5"
                    >
                      <span>{isRtl ? 'التفاصيل' : 'Details'}</span>
                      <Eye size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
