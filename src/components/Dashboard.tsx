import React, { useState } from 'react';
import { Property, UserSession, Language } from '../types';
import { 
  Plus, Trash2, Heart, PlusCircle, Building, LayoutList, 
  Sparkles, Check, Image as ImageIcon, MapPin, Bed, Bath, 
  Maximize, Eye, DollarSign, Key, Save, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardProps {
  properties: Property[];
  setProperties: (props: Property[]) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  session: UserSession;
  lang: Language;
  setSelectedProperty: (prop: Property | null) => void;
  setView: (view: 'home' | 'explorer' | 'dashboard') => void;
}

export default function Dashboard({
  properties,
  setProperties,
  favorites,
  toggleFavorite,
  session,
  lang,
  setSelectedProperty,
  setView,
}: DashboardProps) {
  const isRtl = lang === 'ar';
  const isAgent = session.role === 'agent';

  // State to toggle between "My Listings" and "Add Listing" inside Agent Dashboard
  const [activeTab, setActiveTab] = useState<'listings' | 'add'>('listings');

  // Form states for adding new properties
  const [titleAr, setTitleAr] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [type, setType] = useState<'apartment' | 'villa' | 'office' | 'chalet'>('apartment');
  const [purpose, setPurpose] = useState<'sale' | 'rent'>('sale');
  const [price, setPrice] = useState('');
  const [locationAr, setLocationAr] = useState('');
  const [locationEn, setLocationEn] = useState('');
  const [districtAr, setDistrictAr] = useState('');
  const [districtEn, setDistrictEn] = useState('');
  const [area, setArea] = useState('');
  const [bedrooms, setBedrooms] = useState('2');
  const [bathrooms, setBathrooms] = useState('2');
  const [descriptionAr, setDescriptionAr] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [lat, setLat] = useState('40'); // default mock map coords
  const [lng, setLng] = useState('40'); // default mock map coords

  // Custom amenities checklists
  const [amenitiesArInput, setAmenitiesArInput] = useState('');
  const [amenitiesEnInput, setAmenitiesEnInput] = useState('');

  const [formSuccess, setFormSuccess] = useState(false);

  // File Upload base64 handler to ensure complete persistence in LocalStorage
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setUploadedImages(prev => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Submit Listing creation
  const handleAddListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleAr || !titleEn || !price || !area || !locationAr || !locationEn) {
      alert(isRtl ? 'يرجى ملء جميع الحقول الإلزامية' : 'Please fill all required fields');
      return;
    }

    const newProperty: Property = {
      id: `prop-custom-${Date.now()}`,
      titleAr,
      titleEn,
      type,
      purpose,
      price: Number(price),
      locationAr,
      locationEn,
      districtAr: districtAr || (isRtl ? 'التجمع الخامس' : 'New Cairo'),
      districtEn: districtEn || 'New Cairo',
      area: Number(area),
      bedrooms: Number(bedrooms),
      bathrooms: Number(bathrooms),
      descriptionAr,
      descriptionEn,
      images: uploadedImages.length > 0 ? uploadedImages : [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80' // default fallback
      ],
      agentId: session.id,
      agentName: session.name,
      agentPhone: '+20 100 123 4567',
      isFeatured: true,
      lat: Number(lat),
      lng: Number(lng),
      amenitiesAr: amenitiesArInput ? amenitiesArInput.split(',').map(s => s.trim()) : ['تكييف مركزي', 'حديقة خاصة'],
      amenitiesEn: amenitiesEnInput ? amenitiesEnInput.split(',').map(s => s.trim()) : ['Central AC', 'Private Garden'],
      surroundingServices: [
        { nameAr: 'سوبرماركت سعودي', nameEn: 'Seoudi Supermarket', distanceAr: '٤ دقائق بالسيارة', distanceEn: '4 min drive', type: 'mall' },
        { nameAr: 'المدرسة الكندية الدولية', nameEn: 'Canadian International School', distanceAr: '٦ دقائق بالسيارة', distanceEn: '6 min drive', type: 'school' }
      ],
      viewsCount: 12,
      createdAt: new Date().toISOString()
    };

    const updatedProperties = [newProperty, ...properties];
    setProperties(updatedProperties);
    localStorage.setItem('real_estate_platform_properties', JSON.stringify(updatedProperties));

    setFormSuccess(true);
    setTimeout(() => {
      setFormSuccess(false);
      resetForm();
      setActiveTab('listings');
    }, 800);
  };

  const resetForm = () => {
    setTitleAr('');
    setTitleEn('');
    setPrice('');
    setPurpose('sale');
    setLocationAr('');
    setLocationEn('');
    setDistrictAr('');
    setDistrictEn('');
    setArea('');
    setBedrooms('2');
    setBathrooms('2');
    setDescriptionAr('');
    setDescriptionEn('');
    setUploadedImages([]);
    setAmenitiesArInput('');
    setAmenitiesEnInput('');
    setLat('40');
    setLng('40');
  };

  const deleteProperty = (id: string) => {
    if (confirm(isRtl ? 'هل أنت متأكد من رغبتك في حذف هذا العقار؟' : 'Are you sure you want to remove this listing?')) {
      const updated = properties.filter(p => p.id !== id);
      setProperties(updated);
      localStorage.setItem('real_estate_platform_properties', JSON.stringify(updated));
    }
  };

  // Filter properties added by this current session user
  const myListings = properties.filter(p => p.agentId === session.id);
  const myFavoritesList = properties.filter(p => favorites.includes(p.id));

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-8 text-left">
      
      {/* 1. Welcoming Hero Panel */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-3xs mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-14 h-14 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center font-bold text-xl uppercase shadow-xs">
            {session.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-bold text-xl md:text-2xl text-gray-900 leading-none">
                {isRtl ? `مرحباً بك، ${session.name}` : `Welcome back, ${session.name}`}
              </h1>
              <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200/50 px-2.5 py-1 rounded-md font-bold uppercase tracking-wider">
                {isAgent ? (isRtl ? 'الوكيل المطور' : 'Elite Agent') : (isRtl ? 'عضو مميز' : 'Verified Buyer')}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1.5 font-sans">
              {isRtl 
                ? 'تحكم في تفضيلاتك، وتابع مؤشرات العقارات والصفقات بنقرة واحدة.' 
                : 'Monitor listing performance, saved homes, and transaction stats in real-time.'
              }
            </p>
          </div>
        </div>

        {/* Stats strip */}
        <div className="flex items-center gap-6 border-t md:border-t-0 border-gray-100 pt-4 md:pt-0">
          <div className="flex flex-col text-left md:text-right">
            <span className="text-[10px] text-gray-400 font-sans tracking-wide uppercase">
              {isAgent ? (isRtl ? 'عقاراتي النشطة' : 'My Active Listings') : (isRtl ? 'العقارات المفضلة' : 'Saved Homes')}
            </span>
            <span className="font-display font-bold text-xl text-black mt-1">
              {isAgent ? myListings.length : myFavoritesList.length}
            </span>
          </div>

          <div className="w-px h-8 bg-gray-200" />

          <div className="flex flex-col text-left md:text-right">
            <span className="text-[10px] text-gray-400 font-sans tracking-wide uppercase">
              {isRtl ? 'رصيد المحفظة الافتراضي' : 'Simulated Capital'}
            </span>
            <span className="font-display font-bold text-xl text-emerald-700 mt-1">
              {isAgent 
                ? `${(myListings.reduce((acc, curr) => acc + curr.price, 0) / 1000000).toFixed(1)}M EGP` 
                : `${(myFavoritesList.reduce((acc, curr) => acc + curr.price, 0) / 1000000).toFixed(1)}M EGP`
              }
            </span>
          </div>
        </div>
      </div>

      {/* 2. AGENT DASHBOARD MODULE */}
      {isAgent ? (
        <div className="space-y-6">
          
          {/* Tabs switch */}
          <div className="flex items-center border-b border-gray-200 gap-6">
            <button
              onClick={() => setActiveTab('listings')}
              id="tab-my-listings"
              className={`pb-3 text-sm font-semibold transition-all relative ${
                activeTab === 'listings' 
                  ? 'text-black border-b-2 border-black' 
                  : 'text-gray-400 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <LayoutList size={15} />
                <span>{isRtl ? 'إدارة عقاراتي الحالية' : 'Manage Listings'}</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('add')}
              id="tab-add-listing"
              className={`pb-3 text-sm font-semibold transition-all relative ${
                activeTab === 'add' 
                  ? 'text-black border-b-2 border-black' 
                  : 'text-gray-400 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <PlusCircle size={15} />
                <span>{isRtl ? 'إضافة عقار جديد للنظام' : 'Publish New Asset'}</span>
              </div>
            </button>
          </div>

          {/* Sub-panels */}
          {activeTab === 'listings' ? (
            myListings.length === 0 ? (
              <div className="py-16 bg-white border border-gray-100 rounded-3xl text-center flex flex-col items-center justify-center p-8">
                <Building size={40} className="text-gray-300" />
                <h3 className="font-display font-bold text-gray-900 text-lg mt-4">{isRtl ? 'لم تقم بنشر أي عقارات بعد' : 'No Listings Published'}</h3>
                <p className="text-xs text-gray-500 max-w-sm mt-1">
                  {isRtl 
                    ? 'انقر على حقل "نشر عقار جديد" للبدء في تعبئة بيانات عقارك، وإتاحته فوراً للمطابقة الجغرافية.' 
                    : 'Click "Publish New Asset" to feed detailed property specs and see it map automatically.'
                  }
                </p>
                <button
                  onClick={() => setActiveTab('add')}
                  className="mt-6 px-4 py-2.5 bg-black text-white text-xs font-semibold rounded-xl hover:bg-gray-900 transition-all shadow-md flex items-center gap-1.5"
                >
                  <Plus size={14} />
                  <span>{isRtl ? 'إضافة أول عقار الآن' : 'Publish First Asset'}</span>
                </button>
              </div>
            ) : (
              /* Agent properties list table style */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="agent-active-listings">
                {myListings.map((prop) => (
                  <div key={prop.id} className="bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 group flex flex-col justify-between">
                    <div className="relative aspect-video bg-gray-100 overflow-hidden">
                      <img src={prop.images[0]} alt="Property preview" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <button
                        onClick={() => deleteProperty(prop.id)}
                        id={`delete-btn-${prop.id}`}
                        className="absolute top-3 right-3 p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg shadow-sm transition-colors active:scale-95"
                        title={isRtl ? 'حذف العقار من النظام' : 'Delete Listing'}
                      >
                        <Trash2 size={16} />
                      </button>
                      
                      <span className="absolute bottom-3 left-3 bg-black/85 text-white font-sans text-xs font-bold px-3 py-1.5 rounded-lg capitalize">
                        {isRtl ? (prop.type === 'apartment' ? 'شقة' : prop.type === 'villa' ? 'فيلا' : prop.type === 'chalet' ? 'شاليه' : 'مكتب') : prop.type}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-display font-bold text-gray-900 text-base md:text-lg line-clamp-1">
                          {isRtl ? prop.titleAr : prop.titleEn}
                        </h3>
                        <div className="flex items-center gap-1 text-xs text-gray-500 font-sans mt-1.5">
                          <MapPin size={12} className="text-amber-600" />
                          <span>{isRtl ? prop.locationAr : prop.locationEn}</span>
                        </div>

                        {/* Specs overview */}
                        <div className="flex items-center gap-4 text-gray-600 text-xs md:text-sm mt-4 pt-4 border-t border-gray-100 font-sans">
                          <span className="flex items-center gap-1 font-medium"><Bed size={15} /> {prop.bedrooms} {isRtl ? 'غرف' : 'beds'}</span>
                          <span className="flex items-center gap-1 font-medium"><Bath size={15} /> {prop.bathrooms} {isRtl ? 'حمامات' : 'baths'}</span>
                          <span className="flex items-center gap-1 font-medium"><Maximize size={15} /> {prop.area} {isRtl ? 'م²' : 'm²'}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100 gap-2">
                        <div className="flex flex-col">
                          <span className="font-display font-black text-black text-base md:text-lg">
                            {prop.price.toLocaleString()} EGP
                          </span>
                          <span className={`text-[10px] md:text-xs font-bold mt-1 px-2.5 py-1 rounded-md inline-block w-max text-center ${
                            prop.purpose === 'rent' 
                              ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          }`}>
                            {prop.purpose === 'rent' ? (isRtl ? 'إيجار شهري' : 'For Rent') : (isRtl ? 'للبيع' : 'For Sale')}
                          </span>
                        </div>

                        <button
                          onClick={() => { setSelectedProperty(prop); setView('explorer'); }}
                          className="px-4 py-2 bg-gray-100 hover:bg-black hover:text-white text-xs md:text-sm font-bold rounded-xl transition-all cursor-pointer shadow-2xs"
                        >
                          {isRtl ? 'معاينة العرض' : 'Preview Listing'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            /* ADD LISTING FORM MODULE */
            <form onSubmit={handleAddListing} className="bg-white border-2 border-gray-100 p-8 md:p-10 rounded-3xl shadow-sm space-y-8 text-left" id="add-property-form">
              
              <h3 className="font-display font-bold text-gray-900 text-xl md:text-2xl border-b border-gray-100 pb-4 flex items-center gap-2">
                <PlusCircle size={22} className="text-amber-600" />
                <span>{isRtl ? 'إدخال تفاصيل العقار الجديد' : 'Input Property Details'}</span>
              </h3>

              {formSuccess ? (
                <div className="bg-emerald-50 border-2 border-emerald-100 text-emerald-800 p-5 rounded-2xl flex items-center gap-3">
                  <Check size={24} className="text-emerald-600" />
                  <div className="text-sm md:text-base">
                    <p className="font-bold">{isRtl ? 'تم إدراج ونشر العقار بنجاح!' : 'Asset Published Successfully!'}</p>
                    <p className="text-emerald-600/80 mt-0.5">{isRtl ? 'جاري توجيهك إلى عقاراتك المنشورة...' : 'Transferring back to manager panel...'}</p>
                  </div>
                </div>
              ) : null}

              {/* NEW: Purpose Selection Toggle */}
              <div className="bg-amber-50/40 border border-amber-200/60 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex flex-col gap-1">
                  <h4 className="font-display font-bold text-gray-900 text-base md:text-lg flex items-center gap-2">
                    <Key size={20} className="text-amber-600" />
                    <span>{isRtl ? 'نوع المعاملة العقارية (إلزامي)' : 'Transaction Type (Required)'}</span>
                  </h4>
                  <p className="text-xs md:text-sm text-gray-600">
                    {isRtl 
                      ? 'حدد ما إذا كان العقار معروضاً للبيع النهائي أو للإيجار الشهري لتحديث تفاصيل وحقول السعر المطلوب.' 
                      : 'Choose whether you want to list this property for sale or for monthly rent.'}
                  </p>
                </div>
                
                <div className="flex items-center gap-3 w-full md:w-auto">
                  <button
                    type="button"
                    onClick={() => setPurpose('sale')}
                    className={`flex-1 md:flex-initial px-8 py-4 rounded-xl font-bold text-base md:text-lg transition-all flex items-center justify-center gap-2 border cursor-pointer ${
                      purpose === 'sale'
                        ? 'bg-black text-white border-black shadow-md scale-102'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <DollarSign size={20} />
                    <span>{isRtl ? 'عرض للبيع' : 'For Sale'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPurpose('rent')}
                    className={`flex-1 md:flex-initial px-8 py-4 rounded-xl font-bold text-base md:text-lg transition-all flex items-center justify-center gap-2 border cursor-pointer ${
                      purpose === 'rent'
                        ? 'bg-black text-white border-black shadow-md scale-102'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <Key size={20} />
                    <span>{isRtl ? 'عرض للإيجار' : 'For Rent'}</span>
                  </button>
                </div>
              </div>

              {/* Grid 1: Basic Titles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-900 text-sm md:text-base">{isRtl ? 'عنوان الإعلان بالعربية (إلزامي)' : 'Title in Arabic (Required)'}</label>
                  <input
                    type="text"
                    required
                    value={titleAr}
                    onChange={(e) => setTitleAr(e.target.value)}
                    id="add-title-ar"
                    placeholder="مثال: بنتهاوس فاخر يطل على النيل بالزمالك"
                    className="p-4 border border-gray-300 rounded-xl text-sm md:text-base text-gray-900 placeholder:text-gray-600 font-medium focus:outline-hidden focus:ring-2 focus:ring-black bg-white shadow-2xs"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-900 text-sm md:text-base">{isRtl ? 'عنوان الإعلان بالإنجليزية (إلزامي)' : 'Title in English (Required)'}</label>
                  <input
                    type="text"
                    required
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    id="add-title-en"
                    placeholder="e.g. Luxury Nile-View Penthouse in Zamalek"
                    className="p-4 border border-gray-300 rounded-xl text-sm md:text-base text-gray-900 placeholder:text-gray-600 font-medium focus:outline-hidden focus:ring-2 focus:ring-black bg-white shadow-2xs"
                  />
                </div>
              </div>

              {/* Grid 2: Core Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Property Type */}
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-900 text-sm md:text-base">{isRtl ? 'تصنيف العقار' : 'Property Category'}</label>
                  <select
                    value={type}
                    onChange={(e: any) => setType(e.target.value)}
                    className="p-4 border border-gray-300 rounded-xl bg-white text-sm md:text-base text-gray-900 font-medium w-full shadow-2xs"
                  >
                    <option value="apartment">{isRtl ? 'شقة فاخرة' : 'Apartment'}</option>
                    <option value="villa">{isRtl ? 'فيلا مستقلة' : 'Villa'}</option>
                    <option value="chalet">{isRtl ? 'شاليه ساحلي' : 'Chalet'}</option>
                    <option value="office">{isRtl ? 'مكتب تجاري' : 'Office'}</option>
                  </select>
                </div>

                {/* Price (Dynamic depending on purpose) */}
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-900 text-sm md:text-base">
                    {purpose === 'sale' 
                      ? (isRtl ? 'سعر البيع المطلوب (ج.م) *' : 'Asking Sale Price (EGP) *')
                      : (isRtl ? 'قيمة الإيجار الشهري المطلوب (ج.م) *' : 'Monthly Rent (EGP) *')
                    }
                  </label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    id="add-price"
                    placeholder={purpose === 'sale' ? (isRtl ? 'مثال: 15000000' : 'e.g. 15000000') : (isRtl ? 'مثال: 35000' : 'e.g. 35000')}
                    className="p-4 border border-gray-300 rounded-xl text-sm md:text-base text-gray-900 placeholder:text-gray-600 font-semibold focus:outline-hidden focus:ring-2 focus:ring-black bg-white shadow-2xs"
                  />
                </div>

                {/* Area sqm */}
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-900 text-sm md:text-base">{isRtl ? 'المساحة (متر مربع) *' : 'Total Area (sqm) *'}</label>
                  <input
                    type="number"
                    required
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    id="add-area"
                    placeholder={isRtl ? 'مثال: 240' : 'e.g. 240'}
                    className="p-4 border border-gray-300 rounded-xl text-sm md:text-base text-gray-900 placeholder:text-gray-600 font-medium focus:outline-hidden focus:ring-2 focus:ring-black bg-white shadow-2xs"
                  />
                </div>

                {/* Layout Rooms */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-2">
                    <label className="font-bold text-gray-900 text-sm md:text-base">{isRtl ? 'الغرف' : 'Beds'}</label>
                    <input
                      type="number"
                      value={bedrooms}
                      onChange={(e) => setBedrooms(e.target.value)}
                      className="p-4 border border-gray-300 rounded-xl text-sm md:text-base text-gray-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-black bg-white shadow-2xs text-center"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-bold text-gray-900 text-sm md:text-base">{isRtl ? 'الحمامات' : 'Baths'}</label>
                    <input
                      type="number"
                      value={bathrooms}
                      onChange={(e) => setBathrooms(e.target.value)}
                      className="p-4 border border-gray-300 rounded-xl text-sm md:text-base text-gray-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-black bg-white shadow-2xs text-center"
                    />
                  </div>
                </div>
              </div>

              {/* Grid 3: Location Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-900 text-sm md:text-base">{isRtl ? 'العنوان التفصيلي باللغة العربية *' : 'Full Address in Arabic *'}</label>
                  <input
                    type="text"
                    required
                    value={locationAr}
                    onChange={(e) => setLocationAr(e.target.value)}
                    placeholder="مثال: ش طه حسين، الزمالك، القاهرة"
                    className="p-4 border border-gray-300 rounded-xl text-sm md:text-base text-gray-900 placeholder:text-gray-600 font-medium focus:outline-hidden focus:ring-2 focus:ring-black bg-white shadow-2xs"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-900 text-sm md:text-base">{isRtl ? 'العنوان التفصيلي باللغة الإنجليزية *' : 'Full Address in English *'}</label>
                  <input
                    type="text"
                    required
                    value={locationEn}
                    onChange={(e) => setLocationEn(e.target.value)}
                    placeholder="e.g. Taha Hussein St, Zamalek, Cairo"
                    className="p-4 border border-gray-300 rounded-xl text-sm md:text-base text-gray-900 placeholder:text-gray-600 font-medium focus:outline-hidden focus:ring-2 focus:ring-black bg-white shadow-2xs"
                  />
                </div>
              </div>

              {/* Grid 4: Custom Region Select & Coordinates */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-900 text-sm md:text-base">{isRtl ? 'الحي الرئيسي' : 'Main District'}</label>
                  <select
                    value={districtEn}
                    onChange={(e) => {
                      setDistrictEn(e.target.value);
                      const map: Record<string, string> = {
                        'Zamalek': 'الزمالك',
                        'Fifth Settlement': 'التجمع الخامس',
                        'Downtown': 'وسط البلد',
                        'Maadi': 'المعادي',
                        'Mohandessin': 'المهندسين',
                        'Heliopolis': 'مصر الجديدة',
                        'Sheikh Zayed': 'الشيخ زايد',
                        'North Coast': 'الساحل الشمالي'
                      };
                      setDistrictAr(map[e.target.value] || e.target.value);
                    }}
                    className="p-4 border border-gray-300 rounded-xl bg-white text-sm md:text-base text-gray-900 font-medium shadow-2xs"
                  >
                    <option value="Zamalek">{isRtl ? 'الزمالك' : 'Zamalek'}</option>
                    <option value="Fifth Settlement">{isRtl ? 'التجمع الخامس' : 'Fifth Settlement'}</option>
                    <option value="Downtown">{isRtl ? 'وسط البلد' : 'Downtown'}</option>
                    <option value="Maadi">{isRtl ? 'المعادي' : 'Maadi'}</option>
                    <option value="Mohandessin">{isRtl ? 'المهندسين' : 'Mohandessin'}</option>
                    <option value="Heliopolis">{isRtl ? 'مصر الجديدة' : 'Heliopolis'}</option>
                    <option value="Sheikh Zayed">{isRtl ? 'الشيخ زايد' : 'Sheikh Zayed'}</option>
                    <option value="North Coast">{isRtl ? 'الساحل الشمالي' : 'North Coast'}</option>
                  </select>
                </div>

                {/* Map Pins coordinate simulator */}
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-900 text-sm md:text-base">
                    {isRtl ? 'إحداثي الخريطة الصادي Y (١٠-٩٠)' : 'Map Coordinate Y (10-90)'}
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="90"
                    value={lat}
                    onChange={(e) => setLat(e.target.value)}
                    placeholder="45"
                    className="p-4 border border-gray-300 rounded-xl text-sm md:text-base text-gray-900 placeholder:text-gray-600 font-medium focus:outline-hidden focus:ring-2 focus:ring-black bg-white shadow-2xs text-center"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-900 text-sm md:text-base">
                    {isRtl ? 'إحداثي الخريطة السيني X (١٠-٩٠)' : 'Map Coordinate X (10-90)'}
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="90"
                    value={lng}
                    onChange={(e) => setLng(e.target.value)}
                    placeholder="50"
                    className="p-4 border border-gray-300 rounded-xl text-sm md:text-base text-gray-900 placeholder:text-gray-600 font-medium focus:outline-hidden focus:ring-2 focus:ring-black bg-white shadow-2xs text-center"
                  />
                </div>
              </div>

              {/* Grid 5: Descriptions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-900 text-sm md:text-base">{isRtl ? 'الوصف التفصيلي بالعربية' : 'Detailed Description (Arabic)'}</label>
                  <textarea
                    rows={5}
                    value={descriptionAr}
                    onChange={(e) => setDescriptionAr(e.target.value)}
                    placeholder="اكتب هنا جميع تفاصيل العقار المميزة، نوع التشطيب، والمرافق المتاحة..."
                    className="p-4 border border-gray-300 rounded-xl text-sm md:text-base text-gray-900 placeholder:text-gray-600 font-medium focus:outline-hidden focus:ring-2 focus:ring-black bg-white shadow-2xs resize-none"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-900 text-sm md:text-base">{isRtl ? 'الوصف التفصيلي بالإنجليزية' : 'Detailed Description (English)'}</label>
                  <textarea
                    rows={5}
                    value={descriptionEn}
                    onChange={(e) => setDescriptionEn(e.target.value)}
                    placeholder="Enter absolute specs, luxury notes, finishes, and compound features..."
                    className="p-4 border border-gray-300 rounded-xl text-sm md:text-base text-gray-900 placeholder:text-gray-600 font-medium focus:outline-hidden focus:ring-2 focus:ring-black bg-white shadow-2xs resize-none"
                  />
                </div>
              </div>

              {/* Instant Image Handling Uploader */}
              <div className="bg-gray-50 border-2 border-dashed border-gray-200 p-6 rounded-2xl space-y-4">
                <div className="flex flex-col gap-1">
                  <h4 className="font-display font-bold text-gray-900 text-base flex items-center gap-2">
                    <ImageIcon size={18} className="text-amber-600" />
                    <span>{isRtl ? 'معرض صور العقار المحلي' : 'Local Property Photo Gallery'}</span>
                  </h4>
                  <p className="text-xs md:text-sm text-gray-500">
                    {isRtl 
                      ? 'قم بتحميل صور واقعية للعقار. سيتم ضغطها وتخزينها محلياً لتظهر فوراً للمشترين.' 
                      : 'Upload physical photos. They will convert to data urls and persist inside storage instantly.'
                    }
                  </p>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-6">
                  {/* Styled drop file button */}
                  <label className="w-full md:w-auto px-6 py-4 border-2 border-dashed border-gray-400 rounded-xl flex items-center justify-center gap-2 cursor-pointer hover:border-black hover:bg-white transition-all shadow-xs bg-white">
                    <Plus size={18} />
                    <span className="text-sm md:text-base font-bold text-gray-800">{isRtl ? 'اختيار ملفات الصور...' : 'Select Property Files...'}</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      id="property-file-input"
                      className="hidden"
                    />
                  </label>

                  {uploadedImages.length > 0 && (
                    <div className="flex-1 flex flex-wrap gap-3">
                      {uploadedImages.map((img, i) => (
                        <div key={i} className="relative w-16 h-16 rounded-xl overflow-hidden border-2 border-gray-200 bg-white shadow-xs">
                          <img src={img} alt="Uploaded preview" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setUploadedImages(uploadedImages.filter((_, idx) => idx !== i))}
                            className="absolute top-0 right-0 p-1 bg-black text-white rounded-bl-lg hover:bg-red-600 transition-colors"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Grid 6: Custom comma-separated amenities */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-900 text-sm md:text-base">{isRtl ? 'ميزات العقار بالعربية (مفصولة بفاصلة)' : 'Amenities in Arabic (Comma separated)'}</label>
                  <input
                    type="text"
                    value={amenitiesArInput}
                    onChange={(e) => setAmenitiesArInput(e.target.value)}
                    placeholder="مثال: حديقة خاصة, تكييف مركزي, حارس أمن, مسبح"
                    className="p-4 border border-gray-300 rounded-xl text-sm md:text-base text-gray-900 placeholder:text-gray-600 font-medium focus:outline-hidden focus:ring-2 focus:ring-black bg-white shadow-2xs"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-900 text-sm md:text-base">{isRtl ? 'ميزات العقار بالإنجليزية (مفصولة بفاصلة)' : 'Amenities in English (Comma separated)'}</label>
                  <input
                    type="text"
                    value={amenitiesEnInput}
                    onChange={(e) => setAmenitiesEnInput(e.target.value)}
                    placeholder="e.g. Private Garden, Central AC, 24/7 Security, Private Pool"
                    className="p-4 border border-gray-300 rounded-xl text-sm md:text-base text-gray-900 placeholder:text-gray-600 font-medium focus:outline-hidden focus:ring-2 focus:ring-black bg-white shadow-2xs"
                  />
                </div>
              </div>

              {/* Submit panel */}
              <div className="pt-6 border-t border-gray-100 flex items-center justify-end gap-4">
                <button
                  type="button"
                  onClick={() => { resetForm(); setActiveTab('listings'); }}
                  className="px-6 py-4 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm md:text-base font-bold rounded-xl transition-colors cursor-pointer"
                >
                  {isRtl ? 'إلغاء وإعادة تعيين' : 'Discard Entry'}
                </button>
                <button
                  type="submit"
                  id="btn-submit-property"
                  className="px-8 py-4 bg-black hover:bg-amber-600 hover:text-black text-white text-sm md:text-base font-bold rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-2"
                >
                  <Save size={18} />
                  <span>{isRtl ? 'نشر وتثبيت العقار بالمعرض' : 'Publish Asset & Plot'}</span>
                </button>
              </div>

            </form>
          )}

        </div>
      ) : (
        /* 3. BUYER FAVORITES MODULE */
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
            <Heart size={16} className="text-red-500 fill-red-500" />
            <h2 className="font-display font-bold text-gray-900 text-lg">{isRtl ? 'العقارات المفضلة المحفوظة' : 'My Saved Dream Homes'}</h2>
          </div>

          {myFavoritesList.length === 0 ? (
            <div className="py-16 bg-white border border-gray-100 rounded-3xl text-center flex flex-col items-center justify-center p-8">
              <Heart size={40} className="text-gray-200" />
              <h3 className="font-display font-bold text-gray-900 text-lg mt-4">{isRtl ? 'قائمتك المفضلة فارغة حالياً' : 'Your favorites list is empty'}</h3>
              <p className="text-xs text-gray-500 max-w-sm mt-1">
                {isRtl 
                  ? 'انقر على رمز "القلب" الموجود على أي بطاقة عقار أثناء استكشافك، وسيتم حفظ العقار هنا تلقائياً.' 
                  : 'Click the heart button on any card inside the explorer, and they will accumulate here.'
                }
              </p>
              <button
                onClick={() => setView('explorer')}
                className="mt-6 px-4 py-2.5 bg-black text-white text-xs font-semibold rounded-xl hover:bg-gray-900 transition-all shadow-md"
              >
                {isRtl ? 'استكشاف العقارات الفاخرة' : 'Explore Homes'}
              </button>
            </div>
          ) : (
            /* Favorites list rendering */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="buyer-favorites-grid">
              {myFavoritesList.map((prop) => (
                <div key={prop.id} className="bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 group flex flex-col justify-between">
                  <div className="relative aspect-video bg-gray-100 overflow-hidden">
                    <img src={prop.images[0]} alt="Favorite preview" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <button
                      onClick={() => toggleFavorite(prop.id)}
                      id={`unfav-btn-${prop.id}`}
                      className="absolute top-3 right-3 p-2 bg-white text-red-500 rounded-full shadow-sm hover:scale-110 active:scale-95 transition-transform"
                      title={isRtl ? 'إزالة من المفضلة' : 'Remove Favorite'}
                    >
                      <Heart size={16} fill="currentColor" />
                    </button>
                    
                    <span className="absolute bottom-3 left-3 bg-black/85 text-white font-sans text-xs font-bold px-3 py-1.5 rounded-lg capitalize">
                      {isRtl ? (prop.type === 'apartment' ? 'شقة' : prop.type === 'villa' ? 'فيلا' : prop.type === 'chalet' ? 'شاليه' : 'مكتب') : prop.type}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-bold text-gray-900 text-base md:text-lg line-clamp-1">
                        {isRtl ? prop.titleAr : prop.titleEn}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-gray-500 font-sans mt-1.5">
                        <MapPin size={12} className="text-amber-600" />
                        <span>{isRtl ? prop.locationAr : prop.locationEn}</span>
                      </div>

                      {/* Specs */}
                      <div className="flex items-center gap-4 text-gray-600 text-xs md:text-sm mt-4 pt-4 border-t border-gray-100 font-sans">
                        <span className="flex items-center gap-1 font-medium"><Bed size={15} /> {prop.bedrooms} {isRtl ? 'غرف' : 'beds'}</span>
                        <span className="flex items-center gap-1 font-medium"><Bath size={15} /> {prop.bathrooms} {isRtl ? 'حمامات' : 'baths'}</span>
                        <span className="flex items-center gap-1 font-medium"><Maximize size={15} /> {prop.area} {isRtl ? 'م²' : 'm²'}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100 gap-2">
                      <div className="flex flex-col">
                        <span className="font-display font-black text-black text-base md:text-lg">
                          {prop.price.toLocaleString()} EGP
                        </span>
                        <span className={`text-[10px] md:text-xs font-bold mt-1 px-2.5 py-1 rounded-md inline-block w-max text-center ${
                          prop.purpose === 'rent' 
                            ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        }`}>
                          {prop.purpose === 'rent' ? (isRtl ? 'إيجار شهري' : 'For Rent') : (isRtl ? 'للبيع' : 'For Sale')}
                        </span>
                      </div>

                      <button
                        onClick={() => { setSelectedProperty(prop); setView('explorer'); }}
                        className="px-4 py-2 bg-black hover:bg-amber-600 hover:text-black text-xs md:text-sm text-white font-bold rounded-xl transition-all cursor-pointer shadow-2xs"
                      >
                        {isRtl ? 'تفاصيل كاملة' : 'View Specs'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
