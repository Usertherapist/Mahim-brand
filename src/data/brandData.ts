export type Lang = 'fa' | 'en';

export interface ColorSwatch {
  nameEn: string;
  nameFa: string;
  hex: string;
  roleEn: string;
  roleFa: string;
  isDark: boolean;
  border?: boolean;
}

export const BRAND_COLORS: ColorSwatch[] = [
  {
    nameEn: 'Mahim Gold',
    nameFa: 'طلایی ماهیم',
    hex: '#E6B800',
    roleEn: 'Primary mark, metallic embroidery, woven gold thread, highlights & accents',
    roleFa: 'نشان اصلی، گلدوزی متالیک، بافت زربفت، هایلایت‌ها و دکمه‌ها',
    isDark: false,
  },
  {
    nameEn: 'Absolute Black',
    nameFa: 'مشکی شب',
    hex: '#000000',
    roleEn: 'Key dark editorial spreads, luxury packaging & nocturnal satin collection',
    roleFa: 'پس‌زمینه بخش‌های کلیدی، بسته‌بندی لوکس و کالکشن دارک',
    isDark: true,
  },
  {
    nameEn: 'Charcoal Surface',
    nameFa: 'ذغالی سطوح',
    hex: '#222222',
    roleEn: 'Editorial content cards, typography specimen boxes & dark UI surfaces',
    roleFa: 'کارت‌های محتوایی، باکس تایپوگرافی و سطوح رابط کاربری',
    isDark: true,
  },
  {
    nameEn: 'Pearl White / Cream',
    nameFa: 'سفید صدفی و کرم',
    hex: '#F8F5EE',
    roleEn: 'Luminous satin collection, natural knitwear yarn & light lookbook canvas',
    roleFa: 'کالکشن ساتن روشن، بافت کاموایی و پس‌زمینه بخش‌های لوک‌بوک',
    isDark: false,
    border: true,
  },
  {
    nameEn: 'Pure White',
    nameFa: 'سفید خالص',
    hex: '#FFFFFF',
    roleEn: 'Digital application containers (Squircle & Circle frames) & crisp contrast',
    roleFa: 'فریم‌های اپلیکیشن (Squircle و Circle) و کنتراست تمیز',
    isDark: false,
    border: true,
  },
];

export interface MorphosisItem {
  step: 1 | 2 | 3 | 4 | 5;
  titleEn: string;
  titleFa: string;
  descEn: string;
  descFa: string;
}

export const MORPHOSIS_STEPS: MorphosisItem[] = [
  {
    step: 1,
    titleEn: 'Moon Shapes',
    titleFa: 'هلال‌های ماه',
    descEn: 'Three asymmetrical golden crescents arranged in a graceful vertical rhythm.',
    descFa: 'چیدمان سه هلال نامتقارن طلایی با ریتم عمودی و لطیف.',
  },
  {
    step: 2,
    titleEn: 'Female Face',
    titleFa: 'چهره زنانه',
    descEn: 'Minimal, serene facial contours evoking calm, dignity, and inner grace.',
    descFa: 'فرم‌دهی ساده و آرام به خطوط چهره برای القای وقار و آرامش.',
  },
  {
    step: 3,
    titleEn: 'Hijab / Scarf',
    titleFa: 'چین‌خوردگی شال',
    descEn: 'Fluid scarf layers draping gently over the silhouette of the face.',
    descFa: 'همپوشانی لایه‌های سیال شال و حجاب مدرن بر روی فرم صورت.',
  },
  {
    step: 4,
    titleEn: 'Mahim Detail',
    titleFa: 'ترکیب جزئیات',
    descEn: 'The three golden crescents embrace the delicate facial lines in negative space.',
    descFa: 'ترکیب سه هلال طلایی با جزئیات ظریف چهره در فضای منفی.',
  },
  {
    step: 5,
    titleEn: 'Mahim Final',
    titleFa: 'نشان نهایی ماهیم',
    descEn: 'Inner lines dissolve — only three crescents remain, letting negative space speak.',
    descFa: 'حذف خطوط جزئی؛ تنها سه هلال طلایی می‌مانند که با فضای منفی فرم شال و چهره را تداعی می‌کنند.',
  },
];

export type CollectionKey = 'all' | 'satin' | 'velvet' | 'knitwear';

export interface LookbookItem {
  id: string;
  image: string;
  collection: Exclude<CollectionKey, 'all'>;
  aspect: 'portrait' | 'landscape' | 'wide';
  tagEn: string;
  tagFa: string;
  titleEn: string;
  titleFa: string;
  captionEn: string;
  captionFa: string;
}

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'coastal-satin',
    image: '/images/hero-coastal-satin.jpg',
    collection: 'satin',
    aspect: 'landscape',
    tagEn: 'Silk & Satin · Oversized Abstract',
    tagFa: 'ساتن ابریشمی · پترن انتزاعی بزرگ',
    titleEn: 'Mediterranean Golden Hour',
    titleFa: 'ساعت طلایی مدیترانه',
    captionEn: 'Pearl-cream silk satin printed with oversized golden crescents, styled effortlessly by coastal stone cliffs.',
    captionFa: 'روسری ساتن کرم صدفی با پترن بزرگ و انتزاعی هلال طلایی در نور گرم و حجیم غروب ساحلی.',
  },
  {
    id: 'golden-meadow',
    image: '/images/satin-golden-meadow.jpg',
    collection: 'satin',
    aspect: 'landscape',
    tagEn: 'Silk & Satin · Filled Crescents',
    tagFa: 'ساتن ابریشمی · هلال‌های توپُر',
    titleEn: 'Sunlit Crescent Rhythm',
    titleFa: 'ریتم هلال در آفتاب',
    captionEn: 'Repeating filled golden crescents catching the late afternoon glow amidst floating golden dust.',
    captionFa: 'تکرار ظریف هلال‌های طلایی روی ساتن ابریشمی روشن در فضای لطیف و درخشان گلدن‌تایم.',
  },
  {
    id: 'dark-linear',
    image: '/images/satin-dark-linear.jpg',
    collection: 'satin',
    aspect: 'landscape',
    tagEn: 'Silk & Satin · Nocturnal Linear',
    tagFa: 'ساتن دارک · خطوط مینیمال طلایی',
    titleEn: 'Twilight Linear Silhouette',
    titleFa: 'تضاد شب و خط طلایی',
    captionEn: 'Charcoal-black silk satin traced with hairline golden arcs and an ultra-subtle corner emblem.',
    captionFa: 'ساتن مشکیِ ذغالی با خطوط مینیمال طلایی و گلدوزی بسیار ظریف نشان ماهیم در گوشه کار.',
  },
  {
    id: 'velvet-mountain',
    image: '/images/velvet-mountain-editorial.jpg',
    collection: 'velvet',
    aspect: 'landscape',
    tagEn: 'Winter Velvet Editorial',
    tagFa: 'کالکشن مخمل زربفت زمستانی',
    titleEn: 'Mist & Gilded Velvet',
    titleFa: 'مِه پاییزی و مخمل زربفت',
    captionEn: 'Plush ivory velvet adorned with raised gold-thread crescent embroidery against misty autumn-winter peaks.',
    captionFa: 'مخمل روشن با پرزهای ظریف و دوخت برجسته نخ طلایی در هوای سرد، مه‌آلود و شاعرانه کوهستان.',
  },
  {
    id: 'satin-corner-drape',
    image: '/images/satin-drape-corner.jpg',
    collection: 'satin',
    aspect: 'landscape',
    tagEn: 'Silk & Satin · Subtle Luxury',
    tagFa: 'ساتن ابریشمی · اصل ظرافت',
    titleEn: 'Grace in the Drape',
    titleFa: 'وقار در چینِ پارچه',
    captionEn: 'Faceless editorial study highlighting fluid satin sheen and the signature gold mark at the triangular hem.',
    captionFa: 'کلوزآپ هنری بدون چهره با تمرکز بر درخشش طبیعی ساتن و جایگذاری دقیق نشان در گوشه مثلثی.',
  },
  {
    id: 'knitwear-beret',
    image: '/images/knitwear-beret-travertine.jpg',
    collection: 'knitwear',
    aspect: 'landscape',
    tagEn: 'Artisanal Knitwear · Travertine',
    tagFa: 'بافت کاموایی · کلاه برت فرانسوی',
    titleEn: 'French Beret & Fringed Scarf',
    titleFa: 'کلاه فرانسوی و شال‌گردن بافت',
    captionEn: 'Natural cream wool knit with metallic gold crescent motifs and delicate sewn woven MAHIM patches.',
    captionFa: 'بافت کاموای کرم طبیعی با هلال‌های زربفت و لیبل پارچه‌ای دوخته‌شده روی سنگ تراورتن.',
  },
  {
    id: 'knitwear-beanie',
    image: '/images/knitwear-beanie-wood.jpg',
    collection: 'knitwear',
    aspect: 'landscape',
    tagEn: 'Artisanal Knitwear · Rustic Wood',
    tagFa: 'بافت کاموایی · کلاه لبه تاخورده',
    titleEn: 'Warmth of Winter Craft',
    titleFa: 'گرمای بافت زمستانی',
    captionEn: 'Ribbed winter beanie and matching scarf illuminated by angled window light on weathered timber.',
    captionFa: 'کلاه بافتنی لبه تاخورده و شال هم‌ست با لیبل ظریف ماهیم زیر نور مورب پنجره.',
  },
];

export interface MacroSlide {
  id: string;
  image: string;
  labelEn: string;
  labelFa: string;
  titleEn: string;
  titleFa: string;
  detailEn: string;
  detailFa: string;
}

export const MACRO_SLIDES: MacroSlide[] = [
  {
    id: 'macro-satin',
    image: '/images/macro-satin-embroidery.jpg',
    labelEn: '01 · Silk Satin Embroidery',
    labelFa: '۰۱ · گلدوزی روی ساتن ابریشمی',
    titleEn: 'Metallic Gold Stitch & Final Wordmark',
    titleFa: 'دوخت متالیک طلایی و لوگوتایپ نهایی',
    detailEn: 'Dense satin-stitch gold metallic threads render both the three crescents and the curved MAHIM wordmark with luminous tactile precision.',
    detailFa: 'ظرافت دوخت متالیک طلایی روی بافت ساتن صدفی، نشان سه هلال و حروف قوسی نهایی MAHIM را با کیفیت واقعی به نمایش می‌گذارد.',
  },
  {
    id: 'macro-velvet',
    image: '/images/macro-velvet-embroidery.jpg',
    labelEn: '02 · Winter Velvet Zardozi',
    labelFa: '۰۲ · دوخت برجسته روی مخمل',
    titleEn: 'Raised Gold Thread on Plush Velvet',
    titleFa: 'زربفتِ برجسته روی پرزهای مخمل',
    detailEn: 'Sculptural gold-thread embroidery nestled into soft ivory velvet pile, balancing bold crescent arcs with a delicate corner signature.',
    detailFa: 'هم‌نشینی نخ طلایی برجسته با لطافت پرزهای مخمل روشن؛ توازن میان هلال‌های بزرگ و امضای ظریف گوشه کار.',
  },
  {
    id: 'macro-knit',
    image: '/images/knitwear-beret-travertine.jpg',
    labelEn: '03 · Woven Knitwear Patch',
    labelFa: '۰۳ · لیبل پارچه‌ای روی بافت',
    titleEn: '30% Scaled Subtle Woven Label',
    titleFa: 'لیبل پارچه‌ای ظریف و متناسب با بافت',
    detailEn: 'Every knit scarf and French beret finishes with a petite cream woven patch stitched cleanly at the hem — understated and refined.',
    detailFa: 'روی محصولات بافتنی، از لیبل پارچه‌ای کرم دوخته‌شده در لبه کار با ابعاد حدود ۳۰٪ ظریف‌تر از استاندارد استفاده می‌شود.',
  },
];
