import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'coat'
  | 'dress'
  | 'shirt'
  | 'trousers'
  | 'knit'
  | 'blazer'
  | 'skirt'
  | 'denim';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-trench',
    title: 'ترنچ کت',
    icon: 'coat',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ترنچ کت میدی Sand Classic لاویس',
        caption: 'برش کلاسیک با پارچه گاباردین ضدچروک و کمربند فرم‌دهنده برای استایل شیک روزمره.',
        accentLabel: 'معرفی کالکشن',
        targetProductId: 'lavis-trench-sand',
        gradientClass: 'from-[#111111] via-[#27272a] to-[#18181b]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سایز در صفحه محصول',
        caption: 'بررسی دقیق راهنمای پارچه، قد لباس و وضعیت موجودی سایزهای ۱ و ۲ پیش از افزودن به سبد.',
        accentLabel: 'انتخاب سایز',
        targetProductId: 'lavis-trench-sand',
        gradientClass: 'from-[#111111] via-[#4c0519] to-[#111111]',
      },
    ],
  },
  {
    id: 'story-satin',
    title: 'پیراهن ساتن',
    icon: 'dress',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'درخشش ملایم ساتن مات در مهمانی‌ها',
        caption: 'پیراهن چپ‌وراستی Velvet Rose با گره کمری قابل تنظیم و آستین مچ‌دار ظریف.',
        accentLabel: 'لاین مجلسی',
        targetProductId: 'lavis-satin-wrap',
        gradientClass: 'from-[#18181b] via-[#881337] to-[#111111]',
      },
    ],
  },
  {
    id: 'story-linen',
    title: 'شومیز لینن',
    icon: 'shirt',
    slides: [
      {
        id: 'st-3-1',
        headline: 'خنکی و سادگی با شومیز اورسایز لینن',
        caption: 'مدل Ivory Breeze قابل ست‌کردن با شلوار پارچه‌ای، جین یا دامن پلیسه.',
        accentLabel: 'کمد کپسولی',
        targetProductId: 'lavis-linen-shirt',
        gradientClass: 'from-[#111111] via-[#27272a] to-[#3f3f46]',
      },
    ],
  },
  {
    id: 'story-trousers',
    title: 'شلوار واید',
    icon: 'trousers',
    badge: 'ترند',
    slides: [
      {
        id: 'st-4-1',
        headline: 'شلوار پیلی‌دار کمر بلند لاویس',
        caption: 'ایستایی عالی پارچه فاستونی لطیف بدون زانو انداختن در استفاده طولانی.',
        accentLabel: 'استایل شهری',
        targetProductId: 'lavis-wide-trousers',
        gradientClass: 'from-[#111111] via-[#1d1d20] to-[#27272a]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت لطیف',
    icon: 'knit',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کاردیگان کبریتی Cozy Cream',
        caption: 'بافت نرم و گرم با رنگ‌های خنثی کرم شیری و موکا برای لایه‌بندی پاییزه.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'lavis-knit-cardigan',
        gradientClass: 'from-[#18181b] via-[#3f3f46] to-[#111111]',
      },
    ],
  },
  {
    id: 'story-blazer',
    title: 'کت مزونی',
    icon: 'blazer',
    slides: [
      {
        id: 'st-6-1',
        headline: 'کت بلیزر دابل‌برست Noir Atelier',
        caption: 'الگوی مزونی آسترکشی‌شده با یقه پیک‌لاپل برای استایل رسمی و مینیمال.',
        accentLabel: 'اتلیه لاویس',
        targetProductId: 'lavis-blazer-noir',
        gradientClass: 'from-[#09090b] via-[#18181b] to-[#27272a]',
      },
    ],
  },
  {
    id: 'story-skirt',
    title: 'دامن پلیسه',
    icon: 'skirt',
    slides: [
      {
        id: 'st-7-1',
        headline: 'دامن میدی پلیسه زرشکی',
        caption: 'پلیسه حرارتی بادوام همراه با آستر کامل و کمرکش راحت.',
        accentLabel: 'استایل زنانه',
        targetProductId: 'lavis-pleated-skirt',
        gradientClass: 'from-[#111111] via-[#4c0519] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-denim',
    title: 'کت جین',
    icon: 'denim',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کت جین کژوال دخترانه Urban Indigo',
        caption: 'پارچه جین کتان مقاوم با دوخت تمیز برای ست‌های دانشگاه و روزمره.',
        accentLabel: 'استایل دخترانه',
        targetProductId: 'lavis-denim-jacket',
        gradientClass: 'from-[#111111] via-[#1e293b] to-[#18181b]',
      },
    ],
  },
];
