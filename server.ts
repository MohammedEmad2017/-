import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Default property data to feed as context
const DEFAULT_PROPERTIES = [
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
    descriptionAr: 'بنتهاوس فاخر بتشطيبات راقية وتصميم داخلي فريد يمزج بين العصرية والهدوء. يتميز بإإطلالة بانورامية كاملة على نهر النيل وغرف واسعة مزودة بنوافذ ممتدة من الأرض إلى السقف، وتراس فسيح مثالي للاسترخاء.',
    descriptionEn: 'An exquisite penthouse featuring high-end finishes and unique interior design blending modern style with tranquility. Enjoy absolute panoramic views of the Nile, floor-to-ceiling windows, and a generous terrace perfect for relaxing.',
    amenitiesAr: ['إطلالة مائية', 'تراس كبير', 'أمن على مدار الساعة', 'موقف سيارات مغطى', 'مطبخ مجهز بالكامل'],
    amenitiesEn: ['Waterfront View', 'Grand Terrace', '24/7 Security', 'Covered Parking', 'Fully Fitted Kitchen']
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
    amenitiesAr: ['مسبح خاص', 'حديقة خاصة', 'غرفة خادمة', 'أنظمة ذكية للمنزل', 'منطقة شواء'],
    amenitiesEn: ['Private Pool', 'Private Garden', 'Maids Room', 'Smart Home System', 'BBQ Area']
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
    amenitiesAr: ['أسقف عالية', 'مبنى أثري', 'شرفة واسعة', 'أرضيات خشبية طبيعية', 'مكيفات مركزية'],
    amenitiesEn: ['High Ceilings', 'Historic Building', 'Wide Balcony', 'Natural Hardwood Floors', 'Central AC']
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
    amenitiesAr: ['إنترنت فائق السرعة', 'أمن ٢٤ ساعة', 'إطلالة على الشارع الرئيسي', 'صالة استقبال', 'موقف خاص تحت الأرض'],
    amenitiesEn: ['High-Speed Fiber Internet', '24/7 Security Tower', 'Main Street View', 'Front Desk Reception', 'Private Underground Parking']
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
    amenitiesAr: ['أشجار نادرة', 'مسبح أوليمبي خاص', 'سكن منفصل للحرس', 'قبو كبير', 'مصعد داخلي'],
    amenitiesEn: ['Rare Mature Trees', 'Olympic Private Pool', 'Separate Guard House', 'Large Cellar / Basement', 'Internal Elevator']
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
    amenitiesAr: ['قريب من الخدمات', 'حارس عقار', 'تراس مطل على الحديقة', 'أجهزة مطبخ مدمجة', 'مولد كهربائي للطوارئ'],
    amenitiesEn: ['Close to Premium Amenities', 'Dedicated Concierge', 'Garden-Facing Balcony', 'Integrated Kitchen Appliances', 'Emergency Power Generator']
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
    amenitiesAr: ['صف أول على البحر', 'حديقة خاصة', 'شاطئ خاص', 'حراسة طوال العام', 'منطقة ألعاب أطفال'],
    amenitiesEn: ['First-row Sea View', 'Private Garden', 'Private Beach Access', 'Year-Round Compound Security', 'Kids Play Area']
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
    descriptionEn: 'An exceptional custom villa overlooking the stunning crystal blue lagoon and landscaped horizons in Marassi. Features an extensive luxury lawn, bespoke outdoor seating pavilion, and infinity pool blending into the view.',
    amenitiesAr: ['إإطلالة بحيرة مباشرة', 'مسبح لامتناهي خاص', 'تشطيب ألترا سوبر لوكس', 'غرفة حراسة مستقلة', 'نظام ري ذاتي ذكي'],
    amenitiesEn: ['Direct Lagoon View', 'Private Infinity Pool', 'Ultra Super Lux Finishing', 'Independent Guard Room', 'Automated Irrigation System']
  }
];

// Lazy-initialized Gemini API Client
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error("GEMINI_API_KEY_MISSING");
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: AI Assistant Chat
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages, language } = req.body;
      const isRtl = language === "ar";

      // Try lazy initializing Gemini
      let ai;
      try {
        ai = getAIClient();
      } catch (e: any) {
        // Fallback simulated model if no key is supplied
        console.warn("Gemini API key is missing. Using luxury simulated response mode.");
        return res.json({
          text: isRtl
            ? "مرحباً بك! أنا مستشارك العقاري الذكي من إيوان للقصور العقارية الفاخرة. يبدو أن مفتاح الـ API لـ Gemini لم يتم تفعيله بعد في إعدادات المنصة، ولكن يسعدني جداً مساعدتك واطلاعك على كافة العقارات المتوفرة لدينا. اكتب '**مراسي**' في البحث وهتلاقي الفيلا اللي احنا بنتكلم عنها فقط، ولو عايز تشوف عقارات من نفس المكان اكتب '**الساحل الشمالي**'!"
            : "Welcome to Ewan Mansions AI Advisor! It seems the Gemini API key is not configured in the settings yet. Enter '**Marassi**' in the search box and you will find only the villa we are talking about. If you want to see other properties in the same area, search for '**North Coast**'!",
          simulated: true
        });
      }

      // Convert messages to GoogleGenAI format
      const formattedContents = messages.map((m: any) => ({
        role: m.role === "assistant" ? "model" : m.role,
        parts: [{ text: m.content }]
      }));

      const systemInstruction = `You are 'Ewan AI' (إيوان الذكي), an elite real estate advisor for Ewan Mansions (إيوان للقصور العقارية).
You help buyers find their dream property in Egypt.
You have access to the official properties database:
${JSON.stringify(DEFAULT_PROPERTIES, null, 2)}

Guidelines:
1. Always be professional, ultra-luxury-focused, warm, and helpful.
2. If the user speaks Arabic, reply in elegant Arabic. If they speak English, reply in sophisticated English.
3. Help users find properties matching their budget, space/area, number of rooms, and location preferences in our database.
4. When suggesting properties, describe them with a luxury flair, mention their exact price, location, bedrooms, bathrooms, and high-end amenities. Always write prices nicely like 32,000,000 EGP.
5. Provide helpful real estate advice, such as mortgage estimates, rental yield forecasts, compound comparisons, or district investment potentials in Egypt.
6. If a requested property is not in our database, suggest the closest luxury alternative from our database. Never make up fake properties not in the database! Keep suggestions strictly grounded in the database provided.
7. CRITICAL SEARCH ASSISTANCE: Whenever you recommend, describe, or mention any specific property, you MUST explicitly provide the exact unique search keyword the user can type or copy into the search bar to view ONLY that specific property in the list, and a secondary keyword to find other properties in the same area.
You MUST write exactly this formula (translated or matched to the user's language):
Arabic formula:
"اكتب '**[المصطلح الفريد هنا]**' في البحث وهتلاقي [الفيلا/الشقة/المكتب] اللي احنا بنتكلم عنها فقط، ولو عايز تشوف عقارات من نفس المكان اكتب '**[اسم المنطقة هنا]**'."
English formula:
"Enter '**[Unique Term Here]**' in the search box and you will find only the [villa/apartment/office] we are talking about. If you want to see other properties in the same area, search for '**[Region Name Here]**'."

Use this exact, highly logical, and precise mapping of unique search terms (which are exact substrings of the properties' titles or locations, making them work perfectly and instantly in the application's search bar):
- Zamalek Penthouse (prop-1):
  * Unique Arabic term: "النيل" (Because TitleAr is "شقة فاخرة مطلة على النيل بالزمالك")
  * Unique English term: "Penthouse" or "Nile-View"
  * Region/District name: "الزمالك" (Ar) or "Zamalek" (En)
- Fifth Settlement Villa (prop-2):
  * Unique Arabic term: "مستقلة" (Because TitleAr is "فيلا مستقلة راقية في القاهرة الجديدة")
  * Unique English term: "Standalone" or "Signature"
  * Region/District name: "التجمع الخامس" (Ar) or "Fifth Settlement" (En)
- Downtown Apartment (prop-3):
  * Unique Arabic term: "بوسط البلد" (Because TitleAr is "شقة عصرية بلمسة كلاسيكية بوسط البلد")
  * Unique English term: "Classic-Contemporary" or "Downtown"
  * Region/District name: "وسط البلد" (Ar) or "Downtown" (En)
- Corporate Office (prop-4):
  * Unique Arabic term: "التسعين" or "مكتب إداري"
  * Unique English term: "90th" or "Corporate Office"
  * Region/District name: "التجمع الخامس" (Ar) or "Fifth Settlement" (En)
- Maadi Palace Villa (prop-5):
  * Unique Arabic term: "السرايات" (Because LocationAr is "المعادي السرايات، القاهرة")
  * Unique English term: "Sarayat" or "Grand Classical"
  * Region/District name: "المعادي" (Ar) or "Maadi" (En)
- Mohandessin Apartment (prop-6):
  * Unique Arabic term: "حدائق المهندسين" (Because TitleAr is "شقة واسعة بإطلالة خلابة على حدائق المهندسين")
  * Unique English term: "Garden Views" or "Mohandessin"
  * Region/District name: "المهندسين" (Ar) or "Mohandessin" (En)
- Sahel Chalet (prop-7):
  * Unique Arabic term: "شاليه ساحر" (Because TitleAr is "شاليه ساحر بصف أول على البحر بالساحل الشمالي")
  * Unique English term: "Charming Beachfront"
  * Region/District name: "الساحل الشمالي" (Ar) or "North Coast" (En)
- Marassi Lakeside Villa (prop-10):
  * Unique Arabic term: "مراسي" or "بحيرة"
  * Unique English term: "Marassi" or "Lakeside Palace"
  * Region/District name: "الساحل الشمالي" (Ar) or "North Coast" (En)

Apply this exact pattern for ANY property or location mentioned so that users can instantly, logically, and precisely filter the main application list. Do not use generic words like "شقة" or "فيلا" alone for unique terms as they will show multiple properties. Use the specific unique substrings mapped above so that the user gets exactly that single asset.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({
        text: response.text || ""
      });
    } catch (error: any) {
      console.error("Gemini Chat API Error:", error);
      res.status(500).json({ error: error.message || "Internal server error" });
    }
  });

  // API Route: AI Property Investment Evaluation Report
  app.post("/api/evaluate", async (req, res) => {
    const { propertyId, language } = req.body;
    const isRtl = language === "ar";
    const property = DEFAULT_PROPERTIES.find(p => p.id === propertyId) || DEFAULT_PROPERTIES[0];

    const getSimulatedReport = () => {
      const pricePerSqm = Math.round(property.price / property.area);
      const rating = property.price >= 40000000 ? "AAA" : property.price >= 25000000 ? "AA+" : property.price >= 15000000 ? "AA" : "A+";
      const yieldRate = property.type === 'office' ? '8.8% - 10.5%' : property.type === 'apartment' ? '7.8% - 9.2%' : '5.9% - 7.3%';
      const growthRate = property.locationAr.includes('التجمع') || property.locationEn.toLowerCase().includes('new cairo') 
        ? '+48%' 
        : property.locationAr.includes('زايد') || property.locationEn.toLowerCase().includes('zayed')
        ? '+44%'
        : property.locationAr.includes('الساحل') || property.locationEn.toLowerCase().includes('sahel')
        ? '+42%'
        : property.locationAr.includes('الزمالك') || property.locationEn.toLowerCase().includes('zamalek')
        ? '+35%'
        : '+32%';

      const analysis = isRtl
        ? `تحليل استثماري معتمد لعقار: "${property.titleAr}"
- القيمة السوقية للمتر المربع: يبلغ متوسط سعر المتر المربع في هذا العقار حوالي ${pricePerSqm.toLocaleString()} ج.م، وهو معدل ممتاز للغاية للفئة الفاخرة في منطقة ${property.districtAr} مقارنة بالمؤشرات العامة للسوق.
- العائد والملاءة: يتمتع هذا العقار بمواصفات مرغوبة للغاية تشمل مساحة تبلغ ${property.area} متر مربع مع ${property.bedrooms} غرف نوم و ${property.bathrooms} حمامات، مما يرفع معدلات الطلب عليه بشكل استثنائي. يُتوقع أن يسجل العقار تدفقاً نقدياً سنوياً قوياً وعائداً استثمارياً يبلغ حوالي ${yieldRate}.
- تقييم المميزات الاستراتيجية: مجهز بخدمات وتجهيزات رفيعة المستوى مثل (${property.amenitiesAr.join('، ')}). هذا التنوع الخدمي يعطي العقار ميزة تنافسية مستدامة وحماية عالية ضد التضخم، مما يعزز نسبة نمو رأس المال لتصل إلى ${growthRate} على المدى المتوسط والبعيد.`
        : `Certified Investment Valuation for: "${property.titleEn}"
- Capital Market Value: The calculated price per square meter is approximately ${pricePerSqm.toLocaleString()} EGP, representing an optimal entry point for high-end assets in ${property.districtEn}.
- Asset Specification & Performance: With an area of ${property.area} sqm, featuring ${property.bedrooms} bedrooms and ${property.bathrooms} bathrooms, this asset targets the premier tenant and buyer demographic. Projected annual rental yield is estimated at a solid ${yieldRate}.
- Premium Amenity Evaluation: Outfitted with premium attributes including (${property.amenitiesEn.join(', ')}). This highly attractive mix provides a robust competitive moat and inflation protection, cementing a solid capital appreciation trend forecasted at ${growthRate}.`;

      return {
        rating,
        yieldRate,
        growthRate,
        analysis,
        simulated: true
      };
    };

    try {
      // Try lazy initializing Gemini
      let ai;
      try {
        ai = getAIClient();
      } catch (e: any) {
        // Fallback elegant mockup report if no key is supplied
        return res.json(getSimulatedReport());
      }

      const pricePerSqm = Math.round(property.price / property.area);
      const systemInstruction = `You are an elite real estate investment analyst. Your job is to output a JSON object representing a premium real estate valuation and investment report for a single property.
You MUST output raw JSON matching exactly this schema, without any markdown code block formatting or backticks:
{
  "rating": "string (e.g. AAA, AA+, AA, A+)",
  "yieldRate": "string (e.g. 7.5% - 9.0%)",
  "growthRate": "string (e.g. +42% or +35%)",
  "analysis": "string (A paragraph in the requested language giving deep professional investment analysis of the property's location, pricing of ${property.price.toLocaleString()} EGP, the size of ${property.area} sqm, calculated price per square meter of ${pricePerSqm.toLocaleString()} EGP, and the specific amenities)"
}

Do not include any extra text outside the JSON object. Keep analysis brief, ultra-luxurious, and highly professional. For Arabic language, make sure all terms and descriptions are in high-class investment Arabic.`;

      const prompt = `Generate a luxury investment evaluation report in ${isRtl ? "Arabic" : "English"} for the following property:
Title: ${property.titleEn} / ${property.titleAr}
Type: ${property.type}
Price: ${property.price} EGP
Location: ${property.locationEn} / ${property.locationAr}
Area: ${property.area} sqm
Bedrooms: ${property.bedrooms}
Bathrooms: ${property.bathrooms}
Description: ${property.descriptionEn} / ${property.descriptionAr}
Amenities: ${property.amenitiesEn.join(', ')} / ${property.amenitiesAr.join(', ')}`;

      let responseText = "";
      try {
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
          config: {
            systemInstruction,
            temperature: 0.3,
            responseMimeType: "application/json"
          }
        });
        responseText = response.text || "{}";
      } catch (geminiErr) {
        console.warn("Gemini generation failed, using high-fidelity fallback:", geminiErr);
        return res.json(getSimulatedReport());
      }

      const cleaned = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
      
      try {
        const parsed = JSON.parse(cleaned);
        res.json(parsed);
      } catch (err) {
        // Fallback if parsing fails
        res.json(getSimulatedReport());
      }
    } catch (error: any) {
      console.error("Gemini Evaluate API Error:", error);
      res.json(getSimulatedReport());
    }
  });

  // Vite middleware setup for asset serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
