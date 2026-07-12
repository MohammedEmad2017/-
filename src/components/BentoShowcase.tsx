import React, { useState } from 'react';
import { Property, Language } from '../types';
import { 
  ArrowLeft, MapPin, Bed, Bath, Maximize, Eye, Phone, MessageSquare, 
  Calendar, Check, ShieldCheck, Landmark, Heart, Map, GraduationCap, 
  Activity, Star, Sparkles, Building2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import AIValuation from './AIValuation';

interface BentoShowcaseProps {
  property: Property;
  onBack: () => void;
  lang: Language;
  favorites: string[];
  toggleFavorite: (id: string) => void;
}

export default function BentoShowcase({
  property,
  onBack,
  lang,
  favorites,
  toggleFavorite,
}: BentoShowcaseProps) {
  const [selectedImage, setSelectedImage] = useState(property.images[0]);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [bookedDate, setBookedDate] = useState('');
  const [bookedTime, setBookedTime] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [callAlert, setCallAlert] = useState(false);
  const [whatsappAlert, setWhatsappAlert] = useState(false);

  const isRtl = lang === 'ar';
  const isFav = favorites.includes(property.id);

  // Generate some secondary images if property only has 1 or 2
  const galleryImages = [
    property.images[0],
    property.images[1] || 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80',
    property.images[2] || 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80'
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookedDate || !bookedTime) return;
    
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setIsBookModalOpen(false);
      setBookedDate('');
      setBookedTime('');
    }, 2500);
  };

  const serviceIcon = (type: string) => {
    switch (type) {
      case 'school': return <GraduationCap size={16} className="text-blue-600" />;
      case 'hospital': return <Activity size={16} className="text-emerald-600" />;
      case 'mall': return <Building2 size={16} className="text-amber-600" />;
      case 'park': return <Landmark size={16} className="text-teal-600" />;
      default: return <Star size={16} className="text-purple-600" />;
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-6 text-left" id={`property-details-${property.id}`}>
      
      {/* Top back & actions bar */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          id="detail-back-btn"
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-semibold rounded-xl transition-all cursor-pointer"
        >
          <ArrowLeft size={16} className={isRtl ? 'rotate-180' : ''} />
          <span>{isRtl ? 'العودة لنتائج البحث' : 'Back to Listings'}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => toggleFavorite(property.id)}
            id="detail-fav-btn"
            className="p-3 bg-white hover:bg-gray-50 text-red-500 rounded-full border border-gray-200 shadow-2xs transition-all active:scale-95"
          >
            <Heart size={18} fill={isFav ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      {/* 1. Curated Image Gallery Grid (Bento style) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
        
        {/* Main large visual frame */}
        <div className="lg:col-span-3 aspect-video lg:h-[420px] rounded-2xl overflow-hidden relative shadow-xs bg-gray-100">
          <img
            src={selectedImage}
            alt={isRtl ? property.titleAr : property.titleEn}
            className="w-full h-full object-cover transition-all duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 bg-black/85 backdrop-blur-md text-white text-xs px-3.5 py-1.5 rounded-lg font-semibold capitalize tracking-wide flex items-center gap-1.5">
            <Sparkles size={13} className="text-amber-400" />
            <span>{isRtl ? 'عقار معتمد وموثق' : 'Verified Luxury'}</span>
          </div>
        </div>

        {/* Supporting stacked vertical side gallery */}
        <div className="grid grid-cols-4 lg:grid-cols-1 gap-3 lg:h-[420px]">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              onClick={() => setSelectedImage(img)}
              className={`aspect-video lg:aspect-auto lg:h-[130px] rounded-xl overflow-hidden cursor-pointer bg-gray-100 border-2 transition-all relative ${
                selectedImage === img ? 'border-black scale-[1.02] shadow-xs' : 'border-transparent hover:border-gray-300'
              }`}
            >
              <img src={img} alt="Supporting view" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/5 hover:bg-transparent transition-colors" />
            </div>
          ))}
        </div>

      </div>

      {/* 2. Content Bento Grid split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Main specifications & descriptive details */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Header Title & Pricing */}
          <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs md:text-sm bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1.5 rounded-lg font-black uppercase tracking-wider">
                {isRtl 
                  ? (property.type === 'apartment' ? 'شقة ديلوكس فاخرة' : property.type === 'villa' ? 'فيلا ملكية مستقلة' : property.type === 'office' ? 'مقر إداري مجهز' : 'شاليه ساحلي راقي')
                  : `${property.type} for sale`
                }
              </span>
              <h1 className="font-display font-black text-3xl md:text-4xl text-gray-950 mt-3 leading-tight">
                {isRtl ? property.titleAr : property.titleEn}
              </h1>
              <div className="flex items-center gap-1.5 text-gray-700 text-base md:text-lg font-semibold mt-2">
                <MapPin size={18} className="text-amber-600" />
                <span>{isRtl ? property.locationAr : property.locationEn}</span>
              </div>
            </div>

            <div className="text-left md:text-right flex flex-col md:items-end justify-center">
              <span className="text-xs md:text-sm text-gray-500 font-bold tracking-wide uppercase">{isRtl ? 'السعر المطلوب بالكامل' : 'Asking Price'}</span>
              <span className="font-display font-black text-3xl md:text-4xl text-amber-950 tracking-tight mt-1.5">
                {property.price.toLocaleString()} {isRtl ? 'ج.م' : 'EGP'}
              </span>
              <span className="text-sm md:text-base text-amber-900 font-sans mt-1 font-bold bg-amber-50 px-3 py-1 rounded-lg border border-amber-100">
                ~ {((property.price) / property.area).toFixed(0).toLocaleString()} {isRtl ? 'ج.م لكل متر مربع' : 'EGP / m²'}
              </span>
            </div>
          </div>

          {/* Quick specs grid block */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { labelAr: 'غرف النوم', labelEn: 'Bedrooms', val: property.bedrooms, icon: <Bed className="text-amber-700" size={22} /> },
              { labelAr: 'الحمامات', labelEn: 'Bathrooms', val: property.bathrooms, icon: <Bath className="text-amber-700" size={22} /> },
              { labelAr: 'المساحة الكلية', labelEn: 'Total Area', val: `${property.area} م²`, icon: <Maximize className="text-amber-700" size={22} /> },
              { labelAr: 'إجمالي المشاهدات', labelEn: 'Total Views', val: property.viewsCount, icon: <Eye className="text-amber-700" size={22} /> }
            ].map((item, index) => (
              <div key={index} className="bg-amber-50/20 border-2 border-gray-100 p-5 rounded-2xl flex items-center gap-4 hover:border-amber-300 transition-all">
                <div className="p-3 bg-amber-50 rounded-xl shadow-2xs shrink-0">{item.icon}</div>
                <div className="flex flex-col">
                  <span className="text-xs md:text-sm text-gray-500 font-sans font-bold">{isRtl ? item.labelAr : item.labelEn}</span>
                  <span className="font-display font-extrabold text-gray-950 text-base md:text-lg mt-1">{item.val}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Detailed description panel */}
          <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-xs text-left space-y-6">
            <h3 className="font-display font-black text-gray-950 text-xl md:text-2xl border-b-2 border-amber-500/20 pb-4">
              {isRtl ? 'الوصف التفصيلي والبيانات المعتمدة' : 'Property Description'}
            </h3>
            <p className="text-gray-900 text-base md:text-lg leading-relaxed whitespace-pre-line font-medium font-sans bg-gray-50/50 p-5 rounded-2xl border border-gray-100">
              {isRtl ? property.descriptionAr : property.descriptionEn}
            </p>

            <div>
              <h4 className="font-display font-bold text-gray-950 text-base md:text-lg mb-4 flex items-center gap-2">
                <Sparkles size={18} className="text-amber-600" />
                <span>{isRtl ? 'الميزات والرفاهيات الأساسية الملحقة بالعقار' : 'Amenities & Luxuries'}</span>
              </h4>
              <div className="flex flex-wrap gap-3">
                {(isRtl ? property.amenitiesAr : property.amenitiesEn).map((am, idx) => (
                  <span key={idx} className="px-4 py-2 bg-amber-50/30 border border-amber-200 text-gray-900 text-sm md:text-base rounded-xl font-bold flex items-center gap-2 shadow-2xs">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-600 shrink-0" />
                    <span>{am}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Surrounding Services List & Interactive surrounding map simulation */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-3xs text-left">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
              <h3 className="font-display font-bold text-gray-900 text-lg">
                {isRtl ? 'الخدمات والمرافق المحيطة' : 'Surrounding Amenities & Services'}
              </h3>
              <span className="text-xs text-emerald-800 font-sans bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-md">
                {isRtl ? 'حي حيوي متكامل' : 'Premium Walking District'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              
              {/* Surrounding services locations list */}
              <div className="space-y-3">
                {property.surroundingServices.map((service, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50/60 rounded-xl border border-gray-100/50 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-lg border border-gray-100 shadow-3xs shrink-0">
                        {serviceIcon(service.type)}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-gray-900">{isRtl ? service.nameAr : service.nameEn}</span>
                        <span className="text-[10px] text-gray-400 capitalize">{service.type}</span>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500 font-medium px-2 py-1 bg-white rounded-md border border-gray-100 font-sans">
                      {isRtl ? service.distanceAr : service.distanceEn}
                    </span>
                  </div>
                ))}
              </div>

              {/* Surrounding micro-map SVG simulator */}
              <div className="rounded-xl overflow-hidden border border-gray-100 relative h-full min-h-[200px] bg-slate-50 flex flex-col justify-between p-3">
                <div className="absolute inset-0 opacity-15 pointer-events-none">
                  {/* Grid effect mimicking local street atlas */}
                  <svg width="100%" height="100%">
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="gray" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>

                <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-4">
                  <div className="w-12 h-12 rounded-full bg-amber-500/10 border-2 border-amber-600 animate-pulse flex items-center justify-center shadow-xs">
                    <MapPin size={22} className="text-amber-700" />
                  </div>
                  <span className="text-xs font-bold text-gray-800 mt-2">{isRtl ? 'خريطة النطاق الجغرافي' : 'Geographic Buffer Zone'}</span>
                  <span className="text-[10px] text-gray-400 mt-0.5">{isRtl ? 'المعادي والزمالك تحت حماية إيوان' : 'Fully surveyed and secure location'}</span>
                </div>

                <div className="relative z-10 p-2 bg-white/90 backdrop-blur-xs border border-gray-100 rounded-lg text-center text-[10px] text-gray-500 flex items-center justify-center gap-1">
                  <ShieldCheck size={12} className="text-amber-600" />
                  <span>{isRtl ? 'تطابق أمني وسكني بنسبة ١٠٠٪' : '100% Secure Residential Check'}</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Right 1 Column: Sticky agent details & CTAs */}
        <div className="space-y-6">
          
          {/* AI Investment Report */}
          <AIValuation propertyId={property.id} price={property.price} lang={lang} />
          
          <div className="bg-black text-white p-6 rounded-2xl border border-gray-800 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <h3 className="font-display font-bold text-lg text-amber-400 mb-4 flex items-center gap-2">
              <ShieldCheck size={18} />
              <span>{isRtl ? 'الوكيل المعتمد للطلب' : 'Authorized Project Representative'}</span>
            </h3>

            {/* Agent profile card detail */}
            <div className="flex items-center gap-3 mb-6 bg-white/5 p-3 rounded-xl border border-white/10">
              <div className="w-12 h-12 bg-amber-500 text-black font-bold rounded-lg flex items-center justify-center text-sm shadow-xs uppercase">
                {property.agentName.charAt(0)}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">{property.agentName}</span>
                <span className="text-xs text-gray-400">{isRtl ? 'خبير عقاري معتمد لدى إيوان' : 'Ewan Registered Broker'}</span>
              </div>
            </div>

            {/* Quick action buttons - highly visible */}
            <div className="space-y-2.5">
              
              {/* Call Agent Button */}
              <button
                onClick={() => {
                  setCallAlert(true);
                  setTimeout(() => setCallAlert(false), 3000);
                }}
                id="cta-call-btn"
                className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md cursor-pointer active:scale-95"
              >
                <Phone size={16} />
                <span>{isRtl ? 'اتصل بالوكيل الآن' : 'Call Broker Now'}</span>
              </button>

              {/* WhatsApp Message */}
              <button
                onClick={() => {
                  setWhatsappAlert(true);
                  setTimeout(() => setWhatsappAlert(false), 3000);
                }}
                id="cta-whatsapp-btn"
                className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md cursor-pointer active:scale-95"
              >
                <MessageSquare size={16} />
                <span>{isRtl ? 'مراسلة واتساب فورية' : 'WhatsApp Instant Chat'}</span>
              </button>

              {/* Request Tour Booking Custom Calendar */}
              <button
                onClick={() => setIsBookModalOpen(true)}
                id="cta-tour-btn"
                className="w-full py-3 px-4 bg-white/10 hover:bg-white/25 text-white border border-white/10 font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <Calendar size={16} className="text-amber-400" />
                <span>{isRtl ? 'طلب حجز موعد معاينة' : 'Book a Property Tour'}</span>
              </button>

            </div>

            {/* Small safe indicator */}
            <p className="text-[10px] text-gray-400 text-center mt-4">
              {isRtl ? 'تطبق الشروط والأحكام. أسعار العقارات استرشادية خاضعة للتغيير.' : 'Broker holds exclusive listing contract. Price subject to developer update.'}
            </p>
          </div>

          {/* Safe Purchase Assurance Panel */}
          <div className="bg-amber-50/40 border-2 border-amber-200/50 p-6 md:p-8 rounded-3xl text-left space-y-5 shadow-xs">
            <h4 className="font-display font-black text-amber-950 text-base md:text-lg border-b border-amber-200/60 pb-3 flex items-center gap-2">
              <ShieldCheck size={20} className="text-amber-700" />
              <span>{isRtl ? 'الضمان المالي والقانوني' : 'Financial & Legal Guarantee'}</span>
            </h4>
            <div className="space-y-4">
              {[
                { labelAr: 'مستندات ملكية مسجلة ومفحوصة', labelEn: '100% Audited & Registered Title Deeds' },
                { labelAr: 'عقود بيع موحدة ومحمية قانونياً', labelEn: 'Legally Protected Unified Sale Contracts' },
                { labelAr: 'صفر عمولات خفية أو إضافية', labelEn: 'Zero Hidden or Additional Commissions' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm md:text-base font-bold text-gray-900 font-sans">
                  <Check size={20} className="text-amber-700 shrink-0 mt-0.5 bg-amber-100 rounded-full p-0.5" />
                  <span className="leading-snug">{isRtl ? item.labelAr : item.labelEn}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Floating Success Alerts */}
      <AnimatePresence>
        {callAlert && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 z-50 bg-black text-amber-400 font-sans text-xs md:text-sm font-semibold px-5 py-3 rounded-xl border border-amber-500 flex items-center gap-2 shadow-2xl"
          >
            <Phone size={16} className="animate-bounce" />
            <span>{isRtl ? `جاري الاتصال بـ ${property.agentName}: ${property.agentPhone}` : `Dialing ${property.agentName}: ${property.agentPhone}`}</span>
          </motion.div>
        )}

        {whatsappAlert && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 z-50 bg-emerald-950 text-emerald-400 font-sans text-xs md:text-sm font-semibold px-5 py-3 rounded-xl border border-emerald-500 flex items-center gap-2 shadow-2xl"
          >
            <MessageSquare size={16} className="animate-bounce" />
            <span>{isRtl ? 'جاري فتح نافذة واتساب وإعداد رسالة الاهتمام...' : 'Redirecting to secure WhatsApp chat...'}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Fully Interactive Tour Booking Modal */}
      <AnimatePresence>
        {isBookModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBookModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full relative z-10 shadow-2xl border border-gray-100 text-left"
              id="booking-tour-modal"
            >
              <h3 className="font-display font-bold text-xl text-gray-900 mb-2">
                {isRtl ? 'حجز موعد معاينة ميدانية' : 'Schedule Physical Tour'}
              </h3>
              <p className="text-xs text-gray-500 mb-6">
                {isRtl 
                  ? 'اختر اليوم والوقت المناسبين لك، وسيتولى مستشارنا العقاري ترتيب زيارة خاصة ومثالية للعقار.'
                  : 'Select your preferred slot. A licensed representative will host you for a private showing.'
                }
              </p>

              {bookingSuccess ? (
                <div className="py-8 flex flex-col items-center text-center">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center shadow-xs mb-4">
                    <Check size={26} />
                  </div>
                  <h4 className="font-display font-bold text-emerald-900 text-lg">
                    {isRtl ? 'تم تسجيل الحجز بنجاح!' : 'Tour Confirmed!'}
                  </h4>
                  <p className="text-xs text-gray-500 mt-2">
                    {isRtl 
                      ? 'تم إرسال تفاصيل الموعد للوكيل، وسيتصل بك هاتفياً لتأكيد اللقاء.'
                      : 'Confirmation sent to broker. We will contact you shortly to finalize details.'
                    }
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div className="flex flex-col gap-1.5 text-xs">
                    <label className="font-bold text-gray-700">{isRtl ? 'اختر تاريخ الزيارة' : 'Select Date'}</label>
                    <input
                      type="date"
                      required
                      value={bookedDate}
                      onChange={(e) => setBookedDate(e.target.value)}
                      min="2026-07-12"
                      max="2026-08-30"
                      className="p-3 border border-gray-200 rounded-xl font-sans focus:outline-hidden focus:ring-2 focus:ring-black/10"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs">
                    <label className="font-bold text-gray-700">{isRtl ? 'الوقت المفضل' : 'Preferred Time Slot'}</label>
                    <select
                      required
                      value={bookedTime}
                      onChange={(e) => setBookedTime(e.target.value)}
                      className="p-3 border border-gray-200 rounded-xl font-sans focus:outline-hidden focus:ring-2 focus:ring-black/10 bg-white"
                    >
                      <option value="">{isRtl ? '-- اختر التوقيت --' : '-- Choose Time --'}</option>
                      <option value="10:00 AM">10:00 AM - 12:00 PM ({isRtl ? 'صباحاً' : 'Morning'})</option>
                      <option value="01:00 PM">01:00 PM - 03:00 PM ({isRtl ? 'ظهراً' : 'Afternoon'})</option>
                      <option value="04:00 PM">04:00 PM - 06:00 PM ({isRtl ? 'مساءً' : 'Evening'})</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200/50 rounded-xl text-[10px] text-amber-900 leading-normal">
                    <ShieldCheck size={16} className="text-amber-600 shrink-0" />
                    <span>
                      {isRtl 
                        ? 'تأكيد الحجز مجاني تماماً ولا يترتب عليه أي التزامات مالية.' 
                        : 'Tour requests are 100% free with no deposit requirements.'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsBookModalOpen(false)}
                      className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-xl transition-all text-center"
                    >
                      {isRtl ? 'إلغاء' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-black hover:bg-gray-900 text-white text-xs font-semibold rounded-xl transition-all text-center shadow-md"
                    >
                      {isRtl ? 'تأكيد وحجز' : 'Request Schedule'}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
