import type { Locale } from './site';

export type VehicleCategory = 'sedan' | 'suv' | 'minivan' | 'bus';

export type Content = {
  locale: Locale;
  title: string;
  description: string;
  nav: { services: string; vehicles: string; about: string; contact: string };
  hero: { eyebrow: string; title: string; text: string; primary: string; secondary: string };
  intro: { eyebrow: string; title: string; text: string; points: string[] };
  services: { eyebrow: string; title: string; text: string; items: { title: string; text: string }[] };
  vehicles: { eyebrow: string; title: string; text: string; items: { title: string; text: string; icon: VehicleCategory }[] };
  destinations: { eyebrow: string; title: string; text: string; items: { title: string; text: string; image: string; alt: string }[] };
  contactBlock: { eyebrow: string; title: string; text: string; primary: string; phone: string; social: string };
  footer: { note: string; language: string };
};

const assetPath = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\\/+, '')}`;

const sharedImages = {
  baku: assetPath('images/baku.webp'),
  mountains: assetPath('images/maralgol-kapaz.webp'),
  culture: assetPath('images/sheki-palace.webp'),
};

const english: Content = {
  locale: 'en',
  title: 'Travel to Azerbaijan with a trusted local guide',
  description: 'Private tours, local guidance, and comfortable transport across Azerbaijan for visitors from Arab countries.',
  nav: { services: 'Services', vehicles: 'Vehicles', about: 'Your local guide', contact: 'Contact' },
  hero: { eyebrow: 'Private travel in Azerbaijan', title: 'Travel to Azerbaijan with a trusted local guide.', text: 'Discover the country at your own pace with Arabic-speaking guidance, thoughtful routes, and comfortable private transport.', primary: 'Chat on WhatsApp', secondary: 'Explore services' },
  intro: { eyebrow: 'A smoother way to explore', title: 'Local knowledge, personal attention.', text: 'From start to finish, your journey is shaped around what you want to see, how you want to travel, and the time you have in Azerbaijan.', points: ['Arabic-speaking service', 'Private tours across Azerbaijan', 'Flexible guidance and transport'] },
  services: { eyebrow: 'What we offer', title: 'Travel made simple.', text: 'Choose the kind of support you need, then message us to shape the details around your trip.', items: [
    { title: 'Private tours', text: 'See Azerbaijan through carefully planned routes and memorable local experiences.' },
    { title: 'Local guidance', text: 'Enjoy a more comfortable visit with clear advice, context, and support along the way.' },
    { title: 'Private transport', text: 'Move between airports, cities, and destinations in a vehicle that suits your group.' },
  ] },
  vehicles: { eyebrow: 'Choose your comfort', title: 'The right ride for your journey.', text: 'Select a vehicle category that fits your group and the kind of trip you have in mind.', items: [
    { title: 'Sedan', text: 'A comfortable four-door vehicle for city travel and small groups.', icon: 'sedan' },
    { title: 'SUV', text: 'A spacious cabin and extra luggage room make it a comfortable choice for families and longer journeys.', icon: 'suv' },
    { title: 'Minivan', text: 'An ideal vehicle for families and small groups, with a spacious cabin and comfortable seating.', icon: 'minivan' },
    { title: 'Minibus', text: 'More seats and interior space for larger groups travelling together.', icon: 'bus' },
  ] },
  destinations: { eyebrow: 'Azerbaijan, your way', title: 'From city lights to mountain air.', text: 'Build a day around the places, landscapes, and stories you want to experience.', items: [
    { title: 'Baku and the Caspian Sea', text: 'A broad waterfront view of the city, the sea, and Baku’s modern skyline.', image: sharedImages.baku, alt: 'Baku skyline and the Caspian Sea waterfront' },
    { title: 'Maralgol and Mount Kapaz', text: 'Clear mountain water, deep forest, and the wide landscapes of Göygöl.', image: sharedImages.mountains, alt: 'Maralgol lake and Mount Kapaz in Azerbaijan' },
    { title: "Shaki Khan's Palace", text: 'See the detail and character of one of Azerbaijan’s most distinctive historic buildings.', image: sharedImages.culture, alt: "The full facade of Shaki Khan's Palace in Azerbaijan" },
  ] },
  contactBlock: { eyebrow: 'Start planning', title: 'Tell us what you want to see.', text: 'Send a message on WhatsApp and share your dates, group size, and the kind of experience you are looking for.', primary: 'Message on WhatsApp', phone: 'Call us directly: +994 55 207 27 24', social: 'Follow the journey' },
  footer: { note: 'Private tours, guidance, and transport across Azerbaijan.', language: 'Language' },
};

const arabic: Content = {
  locale: 'ar',
  title: 'سافر إلى أذربيجان مع مرشد محلي موثوق',
  description: 'جولات خاصة وإرشاد محلي وخدمات نقل مريحة في جميع أنحاء أذربيجان للزوار من الدول العربية.',
  nav: { services: 'الخدمات', vehicles: 'السيارات', about: 'مرشدك المحلي', contact: 'تواصل معنا' },
  hero: { eyebrow: 'سفر خاص في أذربيجان', title: 'سافر إلى أذربيجان مع مرشد محلي موثوق.', text: 'اكتشف أذربيجان بالطريقة التي تناسبك، مع خدمة باللغة العربية ومسارات مدروسة ونقل خاص ومريح.', primary: 'تواصل عبر واتساب', secondary: 'اكتشف الخدمات' },
  intro: { eyebrow: 'تجربة أسهل لاكتشاف أذربيجان', title: 'خبرة محلية واهتمام شخصي.', text: 'من البداية إلى النهاية، يتم تنظيم رحلتك وفق الأماكن التي ترغب في زيارتها وطريقة السفر التي تفضلها والوقت المتاح لك في أذربيجان.', points: ['خدمة باللغة العربية', 'جولات خاصة في جميع أنحاء أذربيجان', 'إرشاد ونقل مرنان'] },
  services: { eyebrow: 'خدماتنا', title: 'سفر أبسط وأكثر راحة.', text: 'اختر نوع الخدمة التي تحتاج إليها، ثم تواصل معنا لتنسيق التفاصيل بما يناسب رحلتك.', items: [
    { title: 'جولات خاصة', text: 'اكتشف أذربيجان من خلال مسارات مدروسة وتجارب محلية لا تُنسى.' },
    { title: 'إرشاد محلي', text: 'استمتع بزيارة أكثر راحة مع نصائح واضحة ومعلومات مفيدة ودعم مستمر.' },
    { title: 'نقل خاص', text: 'تنقل بين المطار والمدن والوجهات في سيارة تناسب عدد أفراد مجموعتك.' },
  ] },
  vehicles: { eyebrow: 'اختر راحتك', title: 'السيارة المناسبة لرحلتك.', text: 'اختر فئة السيارة التي تناسب عدد أفراد مجموعتك وطبيعة الرحلة التي تخطط لها.', items: [
    { title: 'سيدان', text: 'سيارة مريحة بأربعة أبواب للتنقل داخل المدينة والمجموعات الصغيرة.', icon: 'sedan' },
    { title: 'دفع رباعي', text: 'مقصورة واسعة ومساحة إضافية للأمتعة تجعلها خياراً مريحاً للعائلات والرحلات الطويلة.', icon: 'suv' },
    { title: 'ميني فان', text: 'سيارة مثالية للعائلات والمجموعات الصغيرة، مع مقصورة واسعة ومقاعد مريحة.', icon: 'minivan' },
    { title: 'حافلة صغيرة', text: 'عدد مقاعد ومساحة داخلية أكبر للمجموعات الكبيرة.', icon: 'bus' },
  ] },
  destinations: { eyebrow: 'أذربيجان كما تحبها', title: 'من أضواء المدينة إلى هواء الجبال.', text: 'صمّم يومك حول الأماكن والمناظر والقصص التي ترغب في اكتشافها.', items: [
    { title: 'باكو وبحر قزوين', text: 'إطلالة واسعة على المدينة والبحر وأفق باكو العصري.', image: sharedImages.baku, alt: 'أفق باكو وواجهة بحر قزوين' },
    { title: 'بحيرة مارال وجبل كاباز', text: 'مياه جبلية صافية وغابات عميقة ومناظر واسعة في غويغول.', image: sharedImages.mountains, alt: 'بحيرة مارال وجبل كاباز في أذربيجان' },
    { title: 'قصر خانات شكي', text: 'شاهد تفاصيل أحد أكثر المباني التاريخية تميزاً في أذربيجان.', image: sharedImages.culture, alt: 'الواجهة الكاملة لقصر خانات شكي في أذربيجان' },
  ] },
  contactBlock: { eyebrow: 'ابدأ بالتخطيط', title: 'أخبرنا بما ترغب في اكتشافه.', text: 'أرسل رسالة عبر واتساب وأخبرنا بتواريخ السفر وعدد أفراد المجموعة ونوع التجربة التي تبحث عنها.', primary: 'راسلنا عبر واتساب', phone: 'للاتصال المباشر: +994 55 207 27 24', social: 'تابع رحلتك معنا' },
  footer: { note: 'جولات خاصة وإرشاد ونقل في جميع أنحاء أذربيجان.', language: 'اللغة' },
};

const azerbaijani: Content = {
  locale: 'az',
  title: 'Etibarlı yerli bələdçi ilə Azərbaycana səyahət edin',
  description: 'Ərəb ölkələrindən gələn qonaqlar üçün Azərbaycanda fərdi turlar, yerli bələdçilik və rahat nəqliyyat xidmətləri.',
  nav: { services: 'Xidmətlər', vehicles: 'Avtomobillər', about: 'Yerli bələdçiniz', contact: 'Əlaqə' },
  hero: { eyebrow: 'Azərbaycanda fərdi səyahət', title: 'Etibarlı yerli bələdçi ilə Azərbaycana səyahət edin.', text: 'Ərəb dilində bələdçilik, düşünülmüş marşrutlar və rahat fərdi nəqliyyatla ölkəni öz tempinizdə kəşf edin.', primary: 'WhatsApp-da yazın', secondary: 'Xidmətlərə baxın' },
  intro: { eyebrow: 'Kəşf etməyin daha rahat yolu', title: 'Yerli təcrübə, fərdi diqqət.', text: 'Başdan sona qədər səyahətiniz görmək istədiyiniz yerlərə, seçdiyiniz nəqliyyat formasına və Azərbaycanda keçirdiyiniz vaxta uyğun qurulur.', points: ['Ərəb dilində xidmət', 'Bütün Azərbaycan üzrə fərdi turlar', 'Çevik bələdçilik və nəqliyyat'] },
  services: { eyebrow: 'Təklif etdiyimiz xidmətlər', title: 'Səyahəti sadələşdiririk.', text: 'Sizə lazım olan dəstəyi seçin və səfərinizin detallarını birlikdə planlaşdırmaq üçün bizimlə əlaqə saxlayın.', items: [
    { title: 'Fərdi turlar', text: 'Düşünülmüş marşrutlar və yaddaqalan yerli təcrübələrlə Azərbaycanı kəşf edin.' },
    { title: 'Yerli bələdçilik', text: 'Aydın məsləhətlər, faydalı məlumatlar və səfər boyu dəstəklə daha rahat səyahət edin.' },
    { title: 'Fərdi nəqliyyat', text: 'Aeroport, şəhərlər və istiqamətlər arasında qrupunuza uyğun avtomobillə hərəkət edin.' },
  ] },
  vehicles: { eyebrow: 'Rahatlığınızı seçin', title: 'Səyahətiniz üçün uyğun avtomobil.', text: 'Qrupunuzun sayına və planlaşdırdığınız səfərin xarakterinə uyğun avtomobil kateqoriyasını seçin.', items: [
    { title: 'Sedan', text: 'Şəhər səfərləri və kiçik qruplar üçün rahat dördqapılı avtomobil.', icon: 'sedan' },
    { title: 'SUV', text: 'Geniş salonu və əlavə baqaj sahəsi ilə ailələr və uzun səfərlər üçün rahat seçim.', icon: 'suv' },
    { title: 'Minivan', text: 'Ailələr və kiçik qruplar üçün geniş salonu və rahat oturacaqları ilə ideal avtomobil.', icon: 'minivan' },
    { title: 'Mikroavtobus', text: 'Böyük qruplar üçün daha çox oturacaq və geniş daxili məkan.', icon: 'bus' },
  ] },
  destinations: { eyebrow: 'Azərbaycanı öz istədiyiniz kimi kəşf edin', title: 'Şəhər işıqlarından dağ havasına.', text: 'Gününüzü görmək istədiyiniz məkanlar, mənzərələr və hekayələr ətrafında planlaşdırın.', items: [
    { title: 'Bakı və Xəzər dənizi', text: 'Şəhərin, dənizin və Bakı siluetinin geniş sahil panoraması.', image: sharedImages.baku, alt: 'Bakı şəhərinin panoraması və Xəzər dənizi sahili' },
    { title: 'Maralgöl və Kəpəz dağı', text: 'Göygöldə təmiz dağ suyu, sıx meşə və geniş təbiət mənzərəsi.', image: sharedImages.mountains, alt: 'Azərbaycanda Maralgöl və Kəpəz dağı' },
    { title: 'Şəki Xan sarayı', text: 'Azərbaycanın ən seçilən tarixi binalarından birinin memarlıq detallarını kəşf edin.', image: sharedImages.culture, alt: 'Azərbaycanda Şəki Xan sarayının tam fasadı' },
  ] },
  contactBlock: { eyebrow: 'Planlaşdırmağa başlayın', title: 'Nə görmək istədiyinizi bizə deyin.', text: 'WhatsApp-da yazın, səyahət tarixlərinizi, qrupunuzun sayını və axtardığınız təcrübəni bizimlə bölüşün.', primary: 'WhatsApp-da əlaqə saxlayın', phone: 'Birbaşa zəng üçün: +994 55 207 27 24', social: 'Səyahəti izləyin' },
  footer: { note: 'Azərbaycan üzrə fərdi turlar, bələdçilik və nəqliyyat.', language: 'Dil' },
};

export const content: Record<Locale, Content> = { en: english, ar: arabic, az: azerbaijani };
