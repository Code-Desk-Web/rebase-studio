/* ============================================================
   غيّري هنا بس: اللينكات والمشاريع
   ============================================================ */
const LINKS = {
  whatsapp: '201091052656',
  instagram: 'https://www.instagram.com/rebasestudio/',
  facebook: 'https://www.facebook.com/share/1AFAWQ7dGT/'
};

/* kind: client = عميل ، concept = تجريبي
   d = عدد صور الكمبيوتر ، m = عدد صور الموبايل (img/ID-d0.webp, img/ID-m0.webp ...) */
const PROJECTS = [
  { id: 'spa', kind: 'client', d: 3, m: 3, name: 'Head Spa by Marwa', url: 'https://headspabymarwa.pages.dev/',
    ar: 'موقع سبا ياباني للشعر وفروة الراس، بالعربي والإنجليزي. بيمشي مع الزائر في خطوات الجلسة واحدة واحدة، وكل جلسة ليها زرار حجز على واتساب.',
    en: 'A bilingual site for a Japanese head spa. It walks the visitor through the session step by step, and every treatment has its own WhatsApp booking button.' },
  { id: 'happy', kind: 'client', d: 3, m: 3, name: 'Happiness Company', url: 'https://happiness-company.pages.dev/',
    ar: 'موقع شركة أنيميشن وترفيه للفنادق والمنتجعات. بيعرض الأنشطة ومعرض الصور ورؤية الشركة.',
    en: 'A site for a hotel and resort entertainment company, presenting its activities, photo gallery and vision.' },
  { id: 'talaa', kind: 'concept', d: 3, m: 2, name: 'طلعة', nameEn: "Tal'a", url: 'https://talaa-menu.vercel.app/',
    ar: 'منيو مطعم على شكل أسانسير: الباب يفتح وكل دور فيه قسم.', en: 'A restaurant menu as an elevator ride: the doors open and every floor is a category.' },
  { id: 'flora', kind: 'concept', d: 3, m: 2, name: 'Flora Store', url: 'https://flora-store-eta.vercel.app/',
    ar: 'متجر مكياج بدرجات ألوان وسلة ولوحة تحكم.', en: 'A makeup store with shades, a cart and an admin dashboard.' },
  { id: 'travel', kind: 'concept', d: 2, m: 2, name: 'Travel', url: 'https://travel-platform-tr.vercel.app/',
    ar: 'موقع رحلات يوم واحد من بورسعيد للقاهرة، بالبرامج والحجز.', en: 'Day trips from Port Said to Cairo, with programmes and booking.' },
  { id: 'lumina', kind: 'concept', d: 1, m: 1, name: 'Lumina Beauty', url: 'https://lumina-shade-and-glow.vercel.app/',
    ar: 'متجر مكياج وعناية بالبشرة، مقسم بالفئات.', en: 'A makeup and skincare store, browsed by category.' },
  { id: 'daily', kind: 'concept', d: 1, m: 1, name: 'Daily Messages', url: 'https://daily-message-for-you.vercel.app/',
    ar: 'كارت كل يوم فيه رسالة حلوة تبدأ بيها يومك.', en: 'A card a day with a sweet message to start with.' },
  { id: 'stars', kind: 'concept', d: 1, m: 1, name: 'Starlight Catcher', url: 'https://stars-catcher.vercel.app/',
    ar: 'لعبة على المتصفح: امسك النجوم قبل ما تقع.', en: 'A browser game: catch the stars before they fall.' },
  { id: 'alba', kind: 'concept', d: 2, m: 2, name: 'Alba Store', url: '', // قيد التنفيذ
    ar: 'متجر شنط وإكسسوارات وعطور.', en: 'A store for bags, accessories and perfumes.' }
];
