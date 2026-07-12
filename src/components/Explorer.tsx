import React, { useState, useEffect } from 'react';
import { Property, Language } from '../types';
import { 
  Search, SlidersHorizontal, MapPin, Bed, Bath, Maximize, 
  Eye, Heart, ChevronDown, RefreshCw, X, Compass, ListFilter 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import BentoShowcase from './BentoShowcase';

interface ExplorerProps {
  properties: Property[];
  favorites: string[];
  toggleFavorite: (id: string) => void;
  lang: Language;
  initialQuery?: string;
  initialType?: string;
  selectedProperty: Property | null;
  setSelectedProperty: (prop: Property | null) => void;
}

export default function Explorer({
  properties,
  favorites,
  toggleFavorite,
  lang,
  initialQuery = '',
  initialType = '',
  selectedProperty,
  setSelectedProperty,
}: ExplorerProps) {
  // Filter States
  const [query, setQuery] = useState(initialQuery);
  const [propertyType, setPropertyType] = useState(initialType);
  const [maxPrice, setMaxPrice] = useState<number>(50000000);
  const [minBeds, setMinBeds] = useState<number>(0);
  const [district, setDistrict] = useState<string>('');

  // Map & Interaction states
  const [hoveredPropertyId, setHoveredPropertyId] = useState<string | null>(null);
  const [mapClickedProperty, setMapClickedProperty] = useState<Property | null>(null);
  const [isSkeletonLoading, setIsSkeletonLoading] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const isRtl = lang === 'ar';

  // Sync initial search states from Hero
  useEffect(() => {
    setQuery(initialQuery);
    setPropertyType(initialType);
  }, [initialQuery, initialType]);

  // Trigger Skeleton Loader whenever filter changes (simulating database round-trip)
  useEffect(() => {
    setIsSkeletonLoading(true);
    const timer = setTimeout(() => {
      setIsSkeletonLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [query, propertyType, maxPrice, minBeds, district]);

  // Unique Districts list for filter dropdown
  const uniqueDistricts = Array.from(new Set(properties.map(p => p.districtEn)));

  // Filter property listings
  const filteredProperties = properties.filter((prop) => {
    // 1. Text Query
    const searchQuery = query.toLowerCase().trim();
    const matchesQuery = !searchQuery || 
      prop.titleEn.toLowerCase().includes(searchQuery) ||
      prop.titleAr.includes(searchQuery) ||
      prop.locationEn.toLowerCase().includes(searchQuery) ||
      prop.locationAr.includes(searchQuery) ||
      prop.districtEn.toLowerCase().includes(searchQuery) ||
      prop.districtAr.includes(searchQuery);

    // 2. Property Type
    const matchesType = !propertyType || prop.type === propertyType;

    // 3. Price
    const matchesPrice = prop.price <= maxPrice;

    // 4. Bedrooms
    const matchesBeds = prop.bedrooms >= minBeds;

    // 5. District
    const matchesDistrict = !district || prop.districtEn === district;

    return matchesQuery && matchesType && matchesPrice && matchesBeds && matchesDistrict;
  });

  const resetFilters = () => {
    setQuery('');
    setPropertyType('');
    setMaxPrice(50000000);
    setMinBeds(0);
    setDistrict('');
  };

  // Render detail view if a property is selected
  if (selectedProperty) {
    return (
      <BentoShowcase
        property={selectedProperty}
        onBack={() => setSelectedProperty(null)}
        lang={lang}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
      />
    );
  }

  return (
    <div className="w-full flex flex-col min-h-[calc(100vh-64px)] bg-gray-50/50 text-left">
      
      {/* 1. Header filter bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3.5 md:px-8 shadow-2xs sticky top-[64px] z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Left search bar */}
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              id="explorer-search-input"
              placeholder={isRtl ? 'ابحث عن عقارك المثالي...' : 'Search by area, compound, type...'}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 text-gray-900 border border-gray-200 rounded-xl text-xs font-sans focus:outline-hidden focus:ring-2 focus:ring-black/10 focus:bg-white transition-all"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black">
                <X size={14} />
              </button>
            )}
          </div>

          {/* Desktop filtering widgets */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* District dropdown */}
            <div className="relative flex flex-col">
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                id="filter-district"
                className="appearance-none pr-8 pl-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-700 focus:outline-hidden cursor-pointer"
              >
                <option value="">{isRtl ? 'المنطقة: الكل' : 'Region: All'}</option>
                {uniqueDistricts.map((d, i) => {
                  const itemAr = properties.find(p => p.districtEn === d)?.districtAr || d;
                  return (
                    <option key={i} value={d}>
                      {isRtl ? itemAr : d}
                    </option>
                  );
                })}
              </select>
              <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>

            {/* Property Type Dropdown */}
            <div className="relative flex flex-col">
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                id="filter-type"
                className="appearance-none pr-8 pl-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-700 focus:outline-hidden cursor-pointer"
              >
                <option value="">{isRtl ? 'النوع: الكل' : 'Type: All'}</option>
                <option value="apartment">{isRtl ? 'شقة' : 'Apartment'}</option>
                <option value="villa">{isRtl ? 'فيلا' : 'Villa'}</option>
                <option value="chalet">{isRtl ? 'شاليه' : 'Chalet'}</option>
                <option value="office">{isRtl ? 'مكتب' : 'Office'}</option>
              </select>
              <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>

            {/* Bedroom Filter */}
            <div className="relative flex flex-col">
              <select
                value={minBeds}
                onChange={(e) => setMinBeds(Number(e.target.value))}
                id="filter-bedrooms"
                className="appearance-none pr-8 pl-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-700 focus:outline-hidden cursor-pointer"
              >
                <option value={0}>{isRtl ? 'الغرف: الكل' : 'Beds: Any'}</option>
                <option value={2}>+2 {isRtl ? 'غرف' : 'Beds'}</option>
                <option value={3}>+3 {isRtl ? 'غرف' : 'Beds'}</option>
                <option value={4}>+4 {isRtl ? 'غرف' : 'Beds'}</option>
                <option value={5}>+5 {isRtl ? 'غرف' : 'Beds'}</option>
              </select>
              <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>

            {/* Price Slider Range Widget */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-xl text-xs">
              <span className="text-gray-500 font-medium whitespace-nowrap">{isRtl ? 'الحد الأقصى للسعر:' : 'Max Price:'}</span>
              <input
                type="range"
                min={5000000}
                max={50000000}
                step={1000000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                id="filter-price-slider"
                className="w-24 md:w-32 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
              />
              <span className="font-bold text-gray-800 whitespace-nowrap">{(maxPrice / 1000000).toFixed(0)}M EGP</span>
            </div>

            {/* Clear filters trigger */}
            <button
              onClick={resetFilters}
              id="btn-reset-filters"
              className="text-gray-500 hover:text-black text-xs font-semibold flex items-center gap-1 transition-colors px-2 py-2"
            >
              <RefreshCw size={12} />
              <span>{isRtl ? 'إعادة ضبط' : 'Clear'}</span>
            </button>
          </div>

          {/* Mobile Filter toggle button */}
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="flex lg:hidden items-center justify-center gap-1.5 py-2 px-4 border border-gray-200 rounded-xl bg-gray-50 text-xs font-semibold text-gray-700"
          >
            <SlidersHorizontal size={14} />
            <span>{isRtl ? 'خيارات الفلترة والتصفية' : 'More Filters'}</span>
          </button>

        </div>
      </div>

      {/* Mobile Drawer Overlay Panel for filters */}
      <AnimatePresence>
        {showMobileFilters && (
          <div className="fixed inset-0 z-40 lg:hidden flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileFilters(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="relative w-80 max-w-full bg-white h-full p-6 shadow-2xl overflow-y-auto flex flex-col z-10 text-left"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
                <h3 className="font-display font-bold text-lg text-gray-900">{isRtl ? 'تصفية العقارات' : 'Filter Properties'}</h3>
                <button onClick={() => setShowMobileFilters(false)} className="p-1 rounded-full bg-gray-100 text-gray-500">
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-5 flex-1">
                {/* District dropdown */}
                <div className="flex flex-col gap-1.5 text-xs">
                  <label className="font-bold text-gray-700">{isRtl ? 'المنطقة الجغرافية' : 'District'}</label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="p-3 bg-gray-50 border border-gray-200 rounded-xl w-full"
                  >
                    <option value="">{isRtl ? 'الكل' : 'All Regions'}</option>
                    {uniqueDistricts.map((d, i) => (
                      <option key={i} value={d}>{isRtl ? d : d}</option>
                    ))}
                  </select>
                </div>

                {/* Property Type Dropdown */}
                <div className="flex flex-col gap-1.5 text-xs">
                  <label className="font-bold text-gray-700">{isRtl ? 'نوع العقار' : 'Property Type'}</label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="p-3 bg-gray-50 border border-gray-200 rounded-xl w-full"
                  >
                    <option value="">{isRtl ? 'الكل' : 'All Types'}</option>
                    <option value="apartment">{isRtl ? 'شقة' : 'Apartment'}</option>
                    <option value="villa">{isRtl ? 'فيلا' : 'Villa'}</option>
                    <option value="chalet">{isRtl ? 'شاليه' : 'Chalet'}</option>
                    <option value="office">{isRtl ? 'مكتب' : 'Office'}</option>
                  </select>
                </div>

                {/* Bedrooms Selection */}
                <div className="flex flex-col gap-1.5 text-xs">
                  <label className="font-bold text-gray-700">{isRtl ? 'الحد الأدنى للغرف' : 'Min Bedrooms'}</label>
                  <select
                    value={minBeds}
                    onChange={(e) => setMinBeds(Number(e.target.value))}
                    className="p-3 bg-gray-50 border border-gray-200 rounded-xl w-full"
                  >
                    <option value={0}>{isRtl ? 'الكل' : 'Any'}</option>
                    <option value={2}>+2 {isRtl ? 'غرف' : 'Beds'}</option>
                    <option value={3}>+3 {isRtl ? 'غرف' : 'Beds'}</option>
                    <option value={4}>+4 {isRtl ? 'غرف' : 'Beds'}</option>
                  </select>
                </div>

                {/* Price Slider */}
                <div className="flex flex-col gap-2 text-xs">
                  <div className="flex items-center justify-between">
                    <label className="font-bold text-gray-700">{isRtl ? 'الحد الأقصى للميزانية' : 'Max Budget'}</label>
                    <span className="font-bold text-amber-800">{(maxPrice / 1000000).toFixed(0)}M EGP</span>
                  </div>
                  <input
                    type="range"
                    min={5000000}
                    max={50000000}
                    step={1000000}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 flex items-center gap-2">
                <button
                  onClick={() => { resetFilters(); setShowMobileFilters(false); }}
                  className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl text-xs text-center"
                >
                  {isRtl ? 'إعادة ضبط' : 'Clear All'}
                </button>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="flex-1 py-3 bg-black hover:bg-gray-900 text-white font-semibold rounded-xl text-xs text-center shadow-md"
                >
                  {isRtl ? 'تطبيق التصفية' : 'Apply Filters'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Main split screen body content */}
      <div className={`flex flex-col lg:flex-row w-full flex-1 max-w-7xl mx-auto ${isRtl ? 'lg:flex-row-reverse' : ''}`}>
        
        {/* Left Side: interactive custom SVG map panel (50% screen) */}
        <div className="w-full lg:w-1/2 lg:sticky lg:top-[128px] h-[340px] lg:h-[calc(100vh-128px)] bg-slate-100 border-b lg:border-b-0 border-gray-200 relative overflow-hidden shadow-inner shrink-0">
          
          {/* Custom Aesthetic Vector SVG map representing Cairo region */}
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* Soft background grids */}
            <defs>
              <pattern id="mapGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#e2e8f0" strokeWidth="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#mapGrid)" />

            {/* Landmass shading */}
            {/* West desert / Zayed landmass */}
            <rect x="0" y="0" width="22" height="100" fill="#fcf6ec" opacity="0.8" />
            
            {/* Green areas (shooting club, parks, gardens) */}
            <circle cx="20" cy="45" r="8" fill="#dcfce7" opacity="0.6" />
            <circle cx="34" cy="50" r="4" fill="#dcfce7" opacity="0.8" /> {/* Gezira Club Zamalek */}
            <rect x="80" y="10" width="20" height="40" fill="#f1f5f9" opacity="0.5" />

            {/* River Nile Vector (flowing vertically from bottom to top with curves) */}
            <path 
              d="M 33 100 Q 30 75 35 50 T 32 0" 
              fill="none" 
              stroke="#bae6fd" 
              strokeWidth="7" 
              strokeLinecap="round" 
              opacity="0.9"
            />
            {/* River inner wave */}
            <path 
              d="M 33 100 Q 30 75 35 50 T 32 0" 
              fill="none" 
              stroke="#0ea5e9" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              opacity="0.35"
            />

            {/* Zamalek Island (drawn on top of Nile) */}
            <path 
              d="M 33 62 C 31 55 31 45 33 38 C 36 38 37 46 36 54 C 35 60 34 62 33 62 Z" 
              fill="#f1f5f9" 
              stroke="#94a3b8" 
              strokeWidth="0.5" 
              opacity="0.95"
            />
            {/* Gezira club green section inside Zamalek */}
            <path 
              d="M 33 55 C 32 50 32 46 33 42 C 34.5 42 35 46 34.5 51 Z" 
              fill="#dcfce7" 
              opacity="0.8"
            />

            {/* Bridges */}
            {/* 6th October Bridge */}
            <line x1="18" y1="48" x2="48" y2="48" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
            {/* 15th May Bridge */}
            <line x1="20" y1="42" x2="46" y2="42" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />

            {/* District text labels */}
            <text x="18" y="22" fill="#94a3b8" fontSize="2.5" fontWeight="bold" fontFamily="Cairo, Tajawal, sans-serif" opacity="0.7">
              {isRtl ? 'الشيخ زايد' : 'Sheikh Zayed'}
            </text>
            <text x="16" y="55" fill="#94a3b8" fontSize="2.5" fontWeight="bold" fontFamily="Cairo, Tajawal, sans-serif" opacity="0.7">
              {isRtl ? 'المهندسين' : 'Mohandessin'}
            </text>
            <text x="31.5" y="36" fill="#475569" fontSize="2.5" fontWeight="bold" fontFamily="Cairo, Tajawal, sans-serif">
              {isRtl ? 'الزمالك' : 'Zamalek'}
            </text>
            <text x="44" y="52" fill="#64748b" fontSize="2.5" fontWeight="bold" fontFamily="Cairo, Tajawal, sans-serif">
              {isRtl ? 'وسط البلد' : 'Downtown'}
            </text>
            <text x="75" y="28" fill="#94a3b8" fontSize="2.5" fontWeight="bold" fontFamily="Cairo, Tajawal, sans-serif" opacity="0.7">
              {isRtl ? 'مصر الجديدة' : 'Heliopolis'}
            </text>
            <text x="78" y="72" fill="#94a3b8" fontSize="2.5" fontWeight="bold" fontFamily="Cairo, Tajawal, sans-serif" opacity="0.7">
              {isRtl ? 'التجمع الخامس' : 'New Cairo'}
            </text>
            <text x="44" y="82" fill="#94a3b8" fontSize="2.5" fontWeight="bold" fontFamily="Cairo, Tajawal, sans-serif" opacity="0.7">
              {isRtl ? 'المعادي' : 'Maadi'}
            </text>
          </svg>

          {/* Interactive Pricing Pins Overlay Layer */}
          <div className="absolute inset-0 pointer-events-none">
            {filteredProperties.map((prop) => {
              const isHovered = hoveredPropertyId === prop.id;
              const isSelected = mapClickedProperty?.id === prop.id;
              
              return (
                <div
                  key={prop.id}
                  className="absolute pointer-events-auto transition-all duration-300"
                  style={{
                    top: `${prop.lat}%`,
                    left: `${prop.lng}%`,
                    transform: 'translate(-50%, -100%)',
                  }}
                >
                  <button
                    onClick={() => setMapClickedProperty(prop)}
                    onMouseEnter={() => setHoveredPropertyId(prop.id)}
                    onMouseLeave={() => setHoveredPropertyId(null)}
                    id={`map-pin-${prop.id}`}
                    className={`px-2 py-1.5 rounded-lg text-[9px] md:text-[10px] font-bold font-sans transition-all duration-200 border shadow-md flex items-center gap-1 cursor-pointer active:scale-95 ${
                      isHovered || isSelected
                        ? 'bg-black text-amber-400 border-amber-400 scale-115 z-30'
                        : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50 scale-100 z-10'
                    }`}
                  >
                    <MapPin size={10} className={isHovered || isSelected ? 'text-amber-400' : 'text-amber-600'} />
                    <span>{(prop.price / 1000000).toFixed(1)}M</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Map interactive selected popup mini-card */}
          <AnimatePresence>
            {mapClickedProperty && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="absolute bottom-4 left-4 right-4 bg-white p-3.5 rounded-2xl border border-gray-100 shadow-xl z-30 flex items-center gap-3.5"
                id="map-detail-popup"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                  <img src={mapClickedProperty.images[0]} alt="Popup thumbnail" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <span className="text-[9px] text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded-sm uppercase font-sans font-bold">
                    {mapClickedProperty.type}
                  </span>
                  <h4 className="font-display font-bold text-xs text-gray-900 truncate mt-1">
                    {isRtl ? mapClickedProperty.titleAr : mapClickedProperty.titleEn}
                  </h4>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-display font-bold text-black text-xs">
                      {mapClickedProperty.price.toLocaleString()} EGP
                    </span>
                    <button
                      onClick={() => setSelectedProperty(mapClickedProperty)}
                      id="popup-details-btn"
                      className="text-[10px] font-bold text-amber-800 hover:text-black flex items-center gap-1"
                    >
                      <span>{isRtl ? 'عرض كامل المواصفات' : 'View Full Details'}</span>
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => setMapClickedProperty(null)}
                  className="p-1 rounded-full bg-gray-100 text-gray-500 hover:text-black"
                >
                  <X size={14} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Map top indicators */}
          <div className="absolute top-4 left-4 bg-white/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-gray-100/50 text-[10px] text-gray-500 font-semibold shadow-2xs pointer-events-none">
            {isRtl ? 'مخطط القاهرة التفاعلي' : 'Interactive Cairo Atlas'}
          </div>

          <div className="absolute top-4 right-4 flex flex-col gap-1.5">
            <span className="bg-black text-white px-2.5 py-1.5 rounded-lg text-[10px] font-sans font-bold shadow-xs">
              {filteredProperties.length} {isRtl ? 'عقارات معروضة' : 'Properties Plotted'}
            </span>
          </div>

          {/* Map blur / skeleton loading overlay */}
          {isSkeletonLoading && (
            <div className="absolute inset-0 bg-slate-50/40 backdrop-blur-xs flex items-center justify-center z-20">
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-md border border-gray-100">
                <RefreshCw size={14} className="animate-spin text-amber-600" />
                <span className="text-xs font-semibold text-gray-700">{isRtl ? 'جاري تحديث الرادار الملاحي...' : 'Calibrating compass pins...'}</span>
              </div>
            </div>
          )}

        </div>

        {/* Right Side: properties listings list (50% screen) */}
        <div className="w-full lg:w-1/2 p-4 md:p-6 space-y-6 overflow-y-auto">
          
          <div className="border-b border-gray-100 pb-5">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="space-y-1">
                {query ? (
                  <>
                    <span className="text-[10px] md:text-xs font-black text-amber-700 uppercase tracking-widest block">
                      {isRtl ? 'استعراض العقارات الفاخرة في:' : 'LUXURY PROPERTIES IN:'}
                    </span>
                    <h2 className="font-display font-black text-gray-950 text-2xl md:text-3xl lg:text-4xl leading-tight" id="explorer-results-count">
                      {query}
                    </h2>
                  </>
                ) : (
                  <h2 className="font-display font-black text-gray-950 text-2xl md:text-3xl" id="explorer-results-count">
                    {isRtl ? 'جميع العقارات المتوفرة' : 'Available Mansions'}
                  </h2>
                )}
                <p className="text-xs md:text-sm text-gray-500 font-sans mt-1">
                  {isRtl 
                    ? `تم العثور على ${filteredProperties.length} عقار متاح ومفحوص قانونياً بالكامل` 
                    : `Found ${filteredProperties.length} fully verified and audited luxury properties`
                  }
                </p>
              </div>

              {/* Quick clean button */}
              {(query || propertyType || minBeds > 0 || district) && (
                <button
                  onClick={resetFilters}
                  className="text-xs font-bold text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200/50 px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-colors shadow-2xs self-start"
                >
                  <X size={14} />
                  <span>{isRtl ? 'إعادة ضبط البحث' : 'Reset Search'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Skeleton Loaders during search updates */}
          {isSkeletonLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((s) => (
                <div key={s} className="bg-white rounded-2xl border border-gray-100 p-4 animate-pulse flex flex-col sm:flex-row gap-4 h-[320px] sm:h-[180px]">
                  <div className="w-full sm:w-44 h-36 bg-gray-200 rounded-xl shrink-0" />
                  <div className="flex-1 space-y-3.5 py-1">
                    <div className="h-3 bg-gray-200 rounded-sm w-1/4" />
                    <div className="h-4.5 bg-gray-200 rounded-sm w-3/4" />
                    <div className="h-3.5 bg-gray-200 rounded-sm w-1/2" />
                    <div className="pt-4 flex items-center justify-between">
                      <div className="h-5 bg-gray-200 rounded-sm w-1/3" />
                      <div className="h-8 bg-gray-200 rounded-sm w-1/4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProperties.length === 0 ? (
            // Empty view
            <div className="py-16 text-center flex flex-col items-center justify-center bg-white rounded-2xl border border-gray-100 p-8">
              <Compass size={40} className="text-gray-300 animate-spin-hover" />
              <h3 className="font-display font-bold text-gray-900 text-lg mt-4">{isRtl ? 'لا توجد عقارات مطابقة' : 'No properties found'}</h3>
              <p className="text-xs text-gray-500 max-w-sm mt-1">
                {isRtl 
                  ? 'يرجى تجربة تعديل معايير البحث أو تصفية الفلاتر لمشاهدة المزيد من العقارات الممتازة.'
                  : 'Try adjusting your budget, filters, or searching another neighborhood.'
                }
              </p>
              <button
                onClick={resetFilters}
                className="mt-6 px-4 py-2 bg-black text-white text-xs font-semibold rounded-xl hover:bg-gray-900 transition-all shadow-md"
              >
                {isRtl ? 'عرض كافة العقارات' : 'View All Assets'}
              </button>
            </div>
          ) : (
            // Properties list
            <div className="space-y-4" id="properties-results-list">
              {filteredProperties.map((prop) => {
                const isFav = favorites.includes(prop.id);
                const isHovered = hoveredPropertyId === prop.id;

                return (
                  <motion.div
                    key={prop.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    onMouseEnter={() => setHoveredPropertyId(prop.id)}
                    onMouseLeave={() => setHoveredPropertyId(null)}
                    id={`property-row-${prop.id}`}
                    className={`bg-white rounded-2xl border transition-all duration-300 p-3.5 flex flex-col sm:flex-row gap-4 hover:shadow-lg relative overflow-hidden group ${
                      isHovered ? 'border-amber-600/60 shadow-xs scale-[1.01]' : 'border-gray-100'
                    }`}
                  >
                    {/* Thumbnail Image Container */}
                    <div className="w-full sm:w-44 h-36 rounded-xl overflow-hidden bg-gray-100 relative shrink-0">
                      <img
                        src={prop.images[0]}
                        alt={isRtl ? prop.titleAr : prop.titleEn}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Heart toggle on image corner */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(prop.id);
                        }}
                        className="absolute top-2.5 right-2.5 p-2 bg-white/90 backdrop-blur-md rounded-full shadow-md text-red-500 hover:scale-110 active:scale-95 transition-transform"
                        title={isRtl ? 'إضافة للمفضلة' : 'Save Property'}
                      >
                        <Heart size={14} fill={isFav ? 'currentColor' : 'none'} />
                      </button>

                      {/* Featured Star Ribbon */}
                      {prop.isFeatured && (
                        <div className="absolute top-2.5 left-2.5 bg-amber-500/90 text-black text-[8px] font-sans font-bold px-2 py-0.5 rounded-sm">
                          {isRtl ? 'نخبة' : 'FEATURED'}
                        </div>
                      )}
                    </div>

                    {/* Specifications details */}
                    <div className="flex-1 flex flex-col justify-between text-left min-w-0">
                      <div>
                        {/* District / area label */}
                        <div className="flex items-center gap-1.5 text-xs md:text-sm text-gray-500 font-sans">
                          <MapPin size={14} className="text-amber-600 shrink-0" />
                          <span className="truncate">{isRtl ? prop.locationAr : prop.locationEn}</span>
                        </div>

                        <h3 className="font-display font-black text-gray-950 text-lg md:text-xl lg:text-2xl mt-1.5 line-clamp-1 group-hover:text-amber-800 transition-colors">
                          {isRtl ? prop.titleAr : prop.titleEn}
                        </h3>

                        {/* Specs badges */}
                        <div className="flex items-center gap-4 text-gray-700 text-sm md:text-base mt-4 border-b border-gray-100 pb-3.5 font-sans">
                          <span className="flex items-center gap-1">
                            <Bed size={16} className="text-amber-700" />
                            <span className="font-black text-gray-950">{prop.bedrooms}</span>
                            <span className="font-medium text-gray-600">{isRtl ? 'غرف' : 'beds'}</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <Bath size={16} className="text-amber-700" />
                            <span className="font-black text-gray-950">{prop.bathrooms}</span>
                            <span className="font-medium text-gray-600">{isRtl ? 'حمامات' : 'baths'}</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <Maximize size={16} className="text-amber-700" />
                            <span className="font-black text-gray-950">{prop.area}</span>
                            <span className="font-medium text-gray-600">{isRtl ? 'م²' : 'm²'}</span>
                          </span>
                        </div>
                      </div>

                      {/* Bottom Price & CTA */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex flex-col">
                          <span className="text-xs text-gray-500 uppercase font-sans tracking-wide font-bold">{isRtl ? 'السعر بالكامل' : 'Price'}</span>
                          <span className="font-display font-black text-gray-950 text-base md:text-lg">
                            {prop.price.toLocaleString()} {isRtl ? 'ج.م' : 'EGP'}
                          </span>
                        </div>

                        <button
                          onClick={() => setSelectedProperty(prop)}
                          className="px-5 py-2.5 bg-black hover:bg-amber-600 hover:text-black text-white text-sm font-bold rounded-xl transition-all shadow-xs cursor-pointer"
                        >
                          {isRtl ? 'عرض التفاصيل والضمانات' : 'View Specs & Guarantees'}
                        </button>
                      </div>
                    </div>

                  </motion.div>
                );
              })}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
