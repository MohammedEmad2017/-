import { Property } from './types';

export const LOCAL_STORAGE_PROPERTIES_KEY = 'real_estate_platform_properties';
export const LOCAL_STORAGE_SESSION_KEY = 'real_estate_platform_session';
export const LOCAL_STORAGE_USERS_KEY = 'real_estate_platform_users';

export const DEFAULT_PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    titleAr: 'شقة فاخرة مطلة على النيل بالزمالك',
    titleEn: 'Luxury Nile-View Penthouse in Zamalek',
    type: 'apartment',
    price: 18500000,
    locationAr: 'الزمالك، القاهرة',
    locationEn: 'Zamalek, Cairo',
    districtAr: 'الزمالك',
    districtEn: 'Zamalek',
    area: 320,
    bedrooms: 4,
    bathrooms: 4,
    descriptionAr: 'بنتهاوس فاخر بتشطيبات راقية وتصميم داخلي فريد يمزج بين العصرية والهدوء. يتميز بإطلالة بانورامية كاملة على نهر النيل وغرف واسعة مزودة بنوافذ ممتدة من الأرض إلى السقف، وتراس فسيح مثالي للاسترخاء.',
    descriptionEn: 'An exquisite penthouse featuring high-end finishes and unique interior design blending modern style with tranquility. Enjoy absolute panoramic views of the Nile, floor-to-ceiling windows, and a generous terrace perfect for relaxing.',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80'
    ],
    agentId: 'agent-1',
    agentName: 'أحمد الشناوي',
    agentPhone: '+20 100 123 4567',
    isFeatured: true,
    lat: 50,
    lng: 34,
    amenitiesAr: ['إطلالة مائية', 'تراس كبير', 'أمن على مدار الساعة', 'موقف سيارات مغطى', 'مطبخ مجهز بالكامل'],
    amenitiesEn: ['Waterfront View', 'Grand Terrace', '24/7 Security', 'Covered Parking', 'Fully Fitted Kitchen'],
    surroundingServices: [
      { nameAr: 'نادي الجزيرة الرياضي', nameEn: 'Gezira Sporting Club', distanceAr: '٥ دقائق مشياً', distanceEn: '5 min walk', type: 'park' },
      { nameAr: 'مستشفى الزمالك الدولي', nameEn: 'Zamalek International Hospital', distanceAr: '٨ دقائق بالسيارة', distanceEn: '8 min drive', type: 'hospital' },
      { nameAr: 'سوبرماركت مترو', nameEn: 'Metro Market', distanceAr: 'دقيقتان مشياً', distanceEn: '2 min walk', type: 'mall' },
      { nameAr: 'مدرسة بورت سعيد اللغات', nameEn: 'Port Said Language School', distanceAr: '١٠ دقائق بالسيارة', distanceEn: '10 min drive', type: 'school' }
    ],
    viewsCount: 1240,
    createdAt: '2026-06-15T12:00:00Z'
  },
  {
    id: 'prop-2',
    titleAr: 'فيلا مستقلة راقية في القاهرة الجديدة',
    titleEn: 'Signature Standalone Villa in New Cairo',
    type: 'villa',
    price: 32000000,
    locationAr: 'التجمع الخامس، القاهرة الجديدة',
    locationEn: 'Fifth Settlement, New Cairo',
    districtAr: 'التجمع الخامس',
    districtEn: 'Fifth Settlement',
    area: 580,
    bedrooms: 5,
    bathrooms: 6,
    descriptionAr: 'فيلا قمة في الفخامة والخصوصية تقع في أحد أرقى الكمبوندات المغلقة بالتجمع الخامس. تتميز بحديقة منسقة خاصة، مسبح دافئ كبير، واجهة حديثة بتصاميم زجاجية تتيح الإضاءة الطبيعية المشرقة للفيلا طوال اليوم.',
    descriptionEn: 'An ultra-luxurious standalone villa situated in an elite gated compound in the Fifth Settlement. Features a professionally landscaped garden, a large heated private pool, and a contemporary glass facade filling the home with sunlight.',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    agentId: 'agent-1',
    agentName: 'أحمد الشناوي',
    agentPhone: '+20 100 123 4567',
    isFeatured: true,
    lat: 60,
    lng: 85,
    amenitiesAr: ['مسبح خاص', 'حديقة خاصة', 'غرفة خادمة', 'أنظمة ذكية للمنزل', 'منطقة شواء'],
    amenitiesEn: ['Private Pool', 'Private Garden', 'Maids Room', 'Smart Home System', 'BBQ Area'],
    surroundingServices: [
      { nameAr: 'كايرو فستيفال سيتي مول', nameEn: 'Cairo Festival City Mall', distanceAr: '١٠ دقائق بالسيارة', distanceEn: '10 min drive', type: 'mall' },
      { nameAr: 'المدرسة الأمريكية الدولية', nameEn: 'American International School', distanceAr: '٧ دقائق بالسيارة', distanceEn: '7 min drive', type: 'school' },
      { nameAr: 'المستشفى الجوي التخصصي', nameEn: 'Air Force Specialized Hospital', distanceAr: '١٢ دقيقة بالسيارة', distanceEn: '12 min drive', type: 'hospital' }
    ],
    viewsCount: 954,
    createdAt: '2026-06-20T09:30:00Z'
  },
  {
    id: 'prop-3',
    titleAr: 'شقة عصرية بلمسة كلاسيكية بوسط البلد',
    titleEn: 'Classic-Contemporary Apartment Downtown',
    type: 'apartment',
    price: 9800000,
    locationAr: 'وسط البلد، القاهرة',
    locationEn: 'Downtown, Cairo',
    districtAr: 'وسط البلد',
    districtEn: 'Downtown',
    area: 190,
    bedrooms: 3,
    bathrooms: 2,
    descriptionAr: 'شقة فريدة من نوعها بوسط البلد تتميز بأسقف عالية، أبواب خشبية أثرية رممت باحترافية، وتجهيزات حمام ومطبخ عصرية. الموقع محاط بأجواء الثقافة والفن والمطاعم الفاخرة.',
    descriptionEn: 'A one-of-a-kind apartment in Downtown featuring elegant high ceilings, fully restored antique wooden doors, and updated modern kitchen & bathroom appliances. Surrounded by cultural nodes, vibrant cafes, and boutique fine dining.',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'
    ],
    agentId: 'agent-2',
    agentName: 'سارة عبد الرحمن',
    agentPhone: '+20 111 987 6543',
    isFeatured: false,
    lat: 48,
    lng: 48,
    amenitiesAr: ['أسقف عالية', 'مبنى أثري', 'شرفة واسعة', 'أرضيات خشبية طبيعية', 'مكيفات مركزية'],
    amenitiesEn: ['High Ceilings', 'Historic Building', 'Wide Balcony', 'Natural Hardwood Floors', 'Central AC'],
    surroundingServices: [
      { nameAr: 'دار الأوبرا المصرية', nameEn: 'Cairo Opera House', distanceAr: '١٢ دقيقة بالسيارة', distanceEn: '12 min drive', type: 'park' },
      { nameAr: 'مستشفى الدمرداش تخصصي', nameEn: 'Demerdash Hospital', distanceAr: '١٥ دقيقة بالسيارة', distanceEn: '15 min drive', type: 'hospital' }
    ],
    viewsCount: 612,
    createdAt: '2026-06-25T14:45:00Z'
  },
  {
    id: 'prop-4',
    titleAr: 'مكتب إداري فاخر في شارع التسعين بالتجمع',
    titleEn: 'Premium Corporate Office on North 90th',
    type: 'office',
    price: 15400000,
    locationAr: 'شارع التسعين الشمالي، التجمع الخامس',
    locationEn: 'North 90th Street, Fifth Settlement',
    districtAr: 'التجمع الخامس',
    districtEn: 'Fifth Settlement',
    area: 145,
    bedrooms: 0,
    bathrooms: 2,
    descriptionAr: 'مقر إداري مجهز بالكامل بأعلى معايير الجودة والتصميم في أرقى الأبراج الإدارية بشارع التسعين. يتميز بخدمات استقبال فندقية، قاعات اجتماعات مشتركة، ونظم تكييف وأمان متطورة.',
    descriptionEn: 'Fully fitted, prime corporate office finished to premium standards in an elite business tower on North 90th Street. Features executive reception service, shared meeting rooms, top-tier central heating, cooling, and fire security systems.',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    agentId: 'agent-1',
    agentName: 'أحمد الشناوي',
    agentPhone: '+20 100 123 4567',
    isFeatured: false,
    lat: 63,
    lng: 88,
    amenitiesAr: ['إنترنت فائق السرعة', 'أمن ٢٤ ساعة', 'إطلالة على الشارع الرئيسي', 'صالة استقبال', 'موقف خاص تحت الأرض'],
    amenitiesEn: ['High-Speed Fiber Internet', '24/7 Security Tower', 'Main Street View', 'Front Desk Reception', 'Private Underground Parking'],
    surroundingServices: [
      { nameAr: 'داون تاون مول التجمع', nameEn: 'Downtown Mall', distanceAr: '٥ دقائق بالسيارة', distanceEn: '5 min drive', type: 'mall' },
      { nameAr: 'مسجد المشير طنطاوي', nameEn: 'Al-Mosheer Mosque', distanceAr: '٨ دقائق بالسيارة', distanceEn: '8 min drive', type: 'mosque' }
    ],
    viewsCount: 340,
    createdAt: '2026-06-28T11:15:00Z'
  },
  {
    id: 'prop-5',
    titleAr: 'فيلا قصر بتصميم كلاسيكي في منطقة المعادي',
    titleEn: 'Grand Classical Palace Villa in Maadi',
    type: 'villa',
    price: 45000000,
    locationAr: 'المعادي السرايات، القاهرة',
    locationEn: 'Maadi Sarayat, Cairo',
    districtAr: 'المعادي',
    districtEn: 'Maadi',
    area: 720,
    bedrooms: 6,
    bathrooms: 7,
    descriptionAr: 'فيلا استثنائية كالقصر تقع في أكثر شوارع المعادي هدوءاً وخضرة بالمعادي السرايات. حديقة ناضجة تحتضن أشجاراً معمرة ومسبحاً غاية في الأناقة، وتشطيبات من أفخم أنواع الرخام الإيطالي الفاخر والخشب الطبيعي.',
    descriptionEn: 'A spectacular palace-style villa situated in the quietest, tree-lined street of Maadi Sarayat. Lush mature gardens house historical trees and an elegant swimming pool. Features premium Italian marble and solid mahogany woodwork throughout.',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80'
    ],
    agentId: 'agent-2',
    agentName: 'سارة عبد الرحمن',
    agentPhone: '+20 111 987 6543',
    isFeatured: true,
    lat: 75,
    lng: 45,
    amenitiesAr: ['أشجار نادرة', 'مسبح أوليمبي خاص', 'سكن منفصل للحرس', 'قبو كبير', 'مصعد داخلي'],
    amenitiesEn: ['Rare Mature Trees', 'Olympic Private Pool', 'Separate Guard House', 'Large Cellar / Basement', 'Internal Elevator'],
    surroundingServices: [
      { nameAr: 'مدرسة المعادي الدولية', nameEn: 'Maadi International School', distanceAr: '٤ دقائق بالسيارة', distanceEn: '4 min drive', type: 'school' },
      { nameAr: 'المعادي كلوب', nameEn: 'Maadi Club', distanceAr: '٥ دقائق مشياً', distanceEn: '5 min walk', type: 'park' },
      { nameAr: 'المعادي جراند مول', nameEn: 'Maadi Grand Mall', distanceAr: '٨ دقائق بالسيارة', distanceEn: '8 min drive', type: 'mall' }
    ],
    viewsCount: 1890,
    createdAt: '2026-07-01T08:00:00Z'
  },
  {
    id: 'prop-6',
    titleAr: 'شقة واسعة بإطلالة خلابة على حدائق المهندسين',
    titleEn: 'Spacious Apartment with Mohandessin Garden Views',
    type: 'apartment',
    price: 8200000,
    locationAr: 'المهندسين، الجيزة',
    locationEn: 'Mohandessin, Giza',
    districtAr: 'المهندسين',
    districtEn: 'Mohandessin',
    area: 240,
    bedrooms: 3,
    bathrooms: 3,
    descriptionAr: 'شقة سكنية متسعة في قلب المهندسين، قريبة جداً من نادي الصيد ومحاطة بالمحلات والمطاعم الشهيرة. تتميز بتوزيع مثالي للغرف وإضاءة هادئة وتشطيبات ديلوكس حديثة بالكامل.',
    descriptionEn: 'A substantial luxury apartment located in the core of Mohandessin, walking distance to Shooting Club and premier retail outlets. Features brilliant zoning, calm ambient lighting, and fully updated deluxe finishes.',
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80'
    ],
    agentId: 'agent-2',
    agentName: 'سارة عبد الرحمن',
    agentPhone: '+20 111 987 6543',
    isFeatured: false,
    lat: 45,
    lng: 20,
    amenitiesAr: ['قريب من الخدمات', 'حارس عقار', 'تراس مطل على الحديقة', 'أجهزة مطبخ مدمجة', 'مولد كهربائي للطوارئ'],
    amenitiesEn: ['Close to Premium Amenities', 'Dedicated Concierge', 'Garden-Facing Balcony', 'Integrated Kitchen Appliances', 'Emergency Power Generator'],
    surroundingServices: [
      { nameAr: 'نادي الصيد المصري', nameEn: 'Shooting Club', distanceAr: '٤ دقائق مشياً', distanceEn: '4 min walk', type: 'park' },
      { nameAr: 'مستشفى الشروق', nameEn: 'El-Shorouk Hospital', distanceAr: '٦ دقائق بالسيارة', distanceEn: '6 min drive', type: 'hospital' }
    ],
    viewsCount: 489,
    createdAt: '2026-07-03T16:20:00Z'
  },
  {
    id: 'prop-7',
    titleAr: 'شاليه ساحر بصف أول على البحر بالساحل الشمالي',
    titleEn: 'Charming Beachfront Chalet - North Coast',
    type: 'chalet',
    price: 12500000,
    locationAr: 'سيدي عبد الرحمن، الساحل الشمالي',
    locationEn: 'Sidi Abdel Rahman, North Coast',
    districtAr: 'الساحل الشمالي',
    districtEn: 'North Coast',
    area: 160,
    bedrooms: 3,
    bathrooms: 2,
    descriptionAr: 'عش متعة الصيف في شاليه مميز جداً على البحر مباشرة بقرية راقية في سيدي عبد الرحمن. تراس كبير يطل على مياه البحر الفيروزية الساحرة، وحديقة خاصة صغيرة، وتجهيزات حديثة تناسب الذوق الرفيع.',
    descriptionEn: 'Indulge in coastal bliss in a prime beachfront chalet in an elite Sidi Abdel Rahman resort. Features a sprawling terrace pointing straight into turquoise waters, a cozy private garden, and top-tier contemporary summer fittings.',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'
    ],
    agentId: 'agent-1',
    agentName: 'أحمد الشناوي',
    agentPhone: '+20 100 123 4567',
    isFeatured: true,
    lat: 15,
    lng: 45,
    amenitiesAr: ['صف أول على البحر', 'حديقة خاصة', 'شاطئ خاص', 'حراسة طوال العام', 'منطقة ألعاب أطفال'],
    amenitiesEn: ['First-row Sea View', 'Private Garden', 'Private Beach Access', 'Year-Round Compound Security', 'Kids Play Area'],
    surroundingServices: [
      { nameAr: 'أمواج مول', nameEn: 'Amwaj Commercial Hub', distanceAr: '٧ دقائق بالسيارة', distanceEn: '7 min drive', type: 'mall' },
      { nameAr: 'عيادة هيلثي بيتش الطبية', nameEn: 'Healthy Beach Medical Clinic', distanceAr: '٥ دقائق بالسيارة', distanceEn: '5 min drive', type: 'hospital' }
    ],
    viewsCount: 1540,
    createdAt: '2026-07-05T10:10:00Z'
  },
  {
    id: 'prop-8',
    titleAr: 'مكتب بنتهاوس فاخر بحي هليوبوليس الراقي',
    titleEn: 'Luxury Penthouse Office in Historic Heliopolis',
    type: 'office',
    price: 11000000,
    locationAr: 'مصر الجديدة، القاهرة',
    locationEn: 'Heliopolis, Cairo',
    districtAr: 'مصر الجديدة',
    districtEn: 'Heliopolis',
    area: 175,
    bedrooms: 0,
    bathrooms: 2,
    descriptionAr: 'مكتب مذهل بهليوبوليس يجمع روعة التصميم الكلاسيكي بالواجهات والتشطيبات الحديثة المطلة على الأبنية التاريخية والحدائق الكبيرة. مناسب ليكون مقراً إقليمياً لشركات كبرى وعيادات تخصصية.',
    descriptionEn: 'Stunning office space in Heliopolis marrying original historic external features with clean luxury interior layouts. Overlooks historic avenues and greenery. Perfectly configured for a regional enterprise headquarters or specialized clinic.',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
    ],
    agentId: 'agent-2',
    agentName: 'سارة عبد الرحمن',
    agentPhone: '+20 111 987 6543',
    isFeatured: false,
    lat: 25,
    lng: 75,
    amenitiesAr: ['مبنى كلاسيكي فخم', 'تراس بانورامي', 'تكييف مركزي مستقل', 'شبكة اتصالات متكاملة', 'مواقف عملاء مريحة'],
    amenitiesEn: ['Historic Heliopolis Facade', 'Panoramic Office Terrace', 'Independent Central Climate Control', 'Integrated Network Cabling', 'Convenient Customer Parking'],
    surroundingServices: [
      { nameAr: 'مستشفى كليوباترا مصر الجديدة', nameEn: 'Cleopatra Hospital', distanceAr: '٣ دقائق بالسيارة', distanceEn: '3 min drive', type: 'hospital' },
      { nameAr: 'مسجد الكوربة الأثري', nameEn: 'Al-Korba Historic Mosque', distanceAr: '٥ دقائق مشياً', distanceEn: '5 min walk', type: 'mosque' },
      { nameAr: 'مترو هليوبوليس الكوربة', nameEn: 'Metro Station - Korba', distanceAr: '٦ دقائق مشياً', distanceEn: '6 min walk', type: 'mall' }
    ],
    viewsCount: 290,
    createdAt: '2026-07-06T15:30:00Z'
  },
  {
    id: 'prop-9',
    titleAr: 'شقة ديلوكس في كمبوند هادئ بالشيخ زايد',
    titleEn: 'Modern Deluxe Apartment in Calm Sheikh Zayed Compound',
    type: 'apartment',
    price: 6800000,
    locationAr: 'الشيخ زايد، الجيزة',
    locationEn: 'Sheikh Zayed, Giza',
    districtAr: 'الشيخ زايد',
    districtEn: 'Sheikh Zayed',
    area: 165,
    bedrooms: 2,
    bathrooms: 2,
    descriptionAr: 'شقة سكنية أنيقة للغاية، تشطيب كامل مجهز، تقع في كمبوند فاخر يتمتع بمساحات خضراء شاسعة وبحيرات صناعية رائعة الجمال. هدوء تام وتوازن ممتاز بين المعيشة والراحة.',
    descriptionEn: 'Extremely chic, fully finished apartment in a boutique Sheikh Zayed compound showcasing generous landscaped grounds, scenic ponds, and absolute serenity. Perfect balance of wellness and contemporary convenience.',
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'
    ],
    agentId: 'agent-1',
    agentName: 'أحمد الشناوي',
    agentPhone: '+20 100 123 4567',
    isFeatured: false,
    lat: 22,
    lng: 15,
    amenitiesAr: ['إطلالة على مساحات خضراء', 'أمن وحراسة مشددة', 'بحيرات صناعية', 'تكييفات راكبة', 'مصعد سريع الحديث'],
    amenitiesEn: ['Green Landscape View', 'Strict Gated Security', 'Scenic Ponds', 'Fitted Split ACs', 'High-Speed Modern Elevator'],
    surroundingServices: [
      { nameAr: 'هايبر وان الشيخ زايد', nameEn: 'Hyperone Sheikh Zayed', distanceAr: '٦ دقائق بالسيارة', distanceEn: '6 min drive', type: 'mall' },
      { nameAr: 'المستشفى السعودي الألماني', nameEn: 'Saudi German Hospital', distanceAr: '١٠ دقائق بالسيارة', distanceEn: '10 min drive', type: 'hospital' },
      { nameAr: 'الحديقة الدولية بالشيخ زايد', nameEn: 'Zayed Central Park', distanceAr: '٥ دقائق بالسيارة', distanceEn: '5 min drive', type: 'park' }
    ],
    viewsCount: 780,
    createdAt: '2026-07-08T09:40:00Z'
  },
  {
    id: 'prop-10',
    titleAr: 'فيلا قصر ساحرة مطلة على بحيرة بالساحل الشمالي',
    titleEn: 'Serene Lakeside Palace Villa - Sahel',
    type: 'villa',
    price: 38000000,
    locationAr: 'مراسي، الساحل الشمالي',
    locationEn: 'Marassi, North Coast',
    districtAr: 'الساحل الشمالي',
    districtEn: 'North Coast',
    area: 520,
    bedrooms: 5,
    bathrooms: 5,
    descriptionAr: 'فيلا استثنائية تتميز بإطلالة ساحرة ومباشرة على البحيرة الكريستالية الدافئة ومساحات خضراء خلابة. حديقة خاصة كبيرة مجهزة بجلسة خارجية أنيقة ومسبح لامتناهي يندمج مع الطبيعة الخلابة.',
    descriptionEn: 'An exceptional custom villa overlooking the stunning crystal blue lagoon and landscaped horizons in Marassi. Features an extensive lush lawn, bespoke outdoor seating pavilion, and infinity pool blending into the view.',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    agentId: 'agent-2',
    agentName: 'سارة عبد الرحمن',
    agentPhone: '+20 111 987 6543',
    isFeatured: true,
    lat: 18,
    lng: 48,
    amenitiesAr: ['إطلالة بحيرة مباشرة', 'مسبح لامتناهي خاص', 'تشطيب ألترا سوبر لوكس', 'غرفة حراسة مستقلة', 'نظام ري ذاتي ذكي'],
    amenitiesEn: ['Direct Lagoon View', 'Private Infinity Pool', 'Ultra Super Lux Finishing', 'Independent Guard Room', 'Automated Irrigation System'],
    surroundingServices: [
      { nameAr: 'امباير سينما ومول مراسي', nameEn: 'Marassi Galleria Mall', distanceAr: '٥ دقائق بالسيارة', distanceEn: '5 min drive', type: 'mall' },
      { nameAr: 'شاطئ مراسي كلوب هوس', nameEn: 'Marassi Beach Clubhouse', distanceAr: '٣ دقائق بالسيارة', distanceEn: '3 min drive', type: 'beach' }
    ],
    viewsCount: 2210,
    createdAt: '2026-07-09T14:15:00Z'
  }
];

export function getProperties(): Property[] {
  const stored = localStorage.getItem(LOCAL_STORAGE_PROPERTIES_KEY);
  if (!stored) {
    const mapped = DEFAULT_PROPERTIES.map(p => ({ ...p, purpose: p.purpose || 'sale' }));
    localStorage.setItem(LOCAL_STORAGE_PROPERTIES_KEY, JSON.stringify(mapped));
    return mapped as Property[];
  }
  try {
    const list = JSON.parse(stored) as Property[];
    return list.map(p => ({ ...p, purpose: p.purpose || 'sale' })) as Property[];
  } catch (e) {
    return DEFAULT_PROPERTIES.map(p => ({ ...p, purpose: p.purpose || 'sale' })) as Property[];
  }
}

export function saveProperties(properties: Property[]): void {
  localStorage.setItem(LOCAL_STORAGE_PROPERTIES_KEY, JSON.stringify(properties));
}

export function initializeSession(): void {
  const stored = localStorage.getItem(LOCAL_STORAGE_SESSION_KEY);
  if (!stored) {
    // default buyer user
    const defaultUser = {
      id: 'user-default',
      name: 'كريم محمود',
      email: 'karim@gmail.com',
      role: 'buyer' as const,
      favorites: ['prop-1', 'prop-5']
    };
    localStorage.setItem(LOCAL_STORAGE_SESSION_KEY, JSON.stringify(defaultUser));
  }
}

export function getSession(): { id: string; name: string; email: string; role: 'buyer' | 'agent'; favorites: string[] } {
  initializeSession();
  const stored = localStorage.getItem(LOCAL_STORAGE_SESSION_KEY);
  return JSON.parse(stored || '{}');
}

export function saveSession(session: any): void {
  localStorage.setItem(LOCAL_STORAGE_SESSION_KEY, JSON.stringify(session));
}

export function logoutSession(): void {
  localStorage.removeItem(LOCAL_STORAGE_SESSION_KEY);
}
