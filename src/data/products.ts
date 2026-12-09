import type { CategoryId } from './categories';

import trenchCoatImg from '../assets/images/product_trench_coat_1796804685155.jpg';
import satinDressImg from '../assets/images/product_satin_dress_1796804683937.jpg';
import linenShirtImg from '../assets/images/product_linen_shirt_1796804683982.jpg';
import tailoredTrousersImg from '../assets/images/product_tailored_trousers_1796804684355.jpg';
import knitCardiganImg from '../assets/images/product_knit_cardigan_1796804685840.jpg';
import blazerNoirSvg from '../assets/images/product_blazer_noir.svg';
import pleatedSkirtSvg from '../assets/images/product_pleated_skirt.svg';
import denimJacketSvg from '../assets/images/product_denim_jacket.svg';
import silkBlouseSvg from '../assets/images/product_silk_blouse.svg';
import cozySetSvg from '../assets/images/product_cozy_set.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'lavis-trench-sand',
    title: 'ترنچ کت میدی زنانه لاویس مدل Sand Classic',
    englishModel: 'Lavis Sand Trench Coat',
    brandName: 'Lavis Collection',
    categoryId: 'manteau',
    categoryLabel: 'مانتو و کت',
    image: trenchCoatImg,
    gallery: [trenchCoatImg, blazerNoirSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کالکشن جدید',
    bestSellerRank: 1,
    shortDescription:
      'ترنچ کت خوش‌فرم با یقه انگلیسی کلاسیک، کمربند هم‌رنگ و پارچه گاباردین ضدچروک مناسب استایل روزمره و رسمی.',
    fullDescription:
      'مدل نمونه Sand Classic برای نمایش تنوع رنگ و سایزبندی پوشاک لاویس طراحی شده است. برش راسته و متعادل، آسترکشی تمیز و ایستایی استاندارد سرشانه‌ها این ترنچ کت را به گزینه‌ای محبوب برای ست‌های پاییزی و بهاری تبدیل می‌کند. (اطلاعات و موجودی نمایشی است.)',
    variants: [
      {
        id: 'trench-sand-38',
        label: 'شنی کرم · سایز ۱ (۳۶-۳۸)',
        colorName: 'شنی کرم',
        colorHex: '#C2A886',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Size 1 (36-38)',
        price: 4680000,
        originalPrice: 5250000,
        stock: 8,
        image: trenchCoatImg,
      },
      {
        id: 'trench-sand-40',
        label: 'شنی کرم · سایز ۲ (۴۰-۴۲)',
        colorName: 'شنی کرم',
        colorHex: '#C2A886',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Size 2 (40-42)',
        price: 4680000,
        originalPrice: 5250000,
        stock: 5,
        image: trenchCoatImg,
      },
      {
        id: 'trench-noir-40',
        label: 'مشکی کلاسیک · سایز ۲ (۴۰-۴۲)',
        colorName: 'مشکی کلاسیک',
        colorHex: '#18181B',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Size 2 (40-42)',
        price: 4850000,
        stock: 0,
        image: trenchCoatImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'گاباردین کتان ترکیبی با آستر ساتن سبک' },
      { label: 'فرم و قواره', value: 'آزاد استاندارد (Relaxed Tailored) با کمربند قابل تنظیم' },
      { label: 'قد کار', value: 'حدود ۱۰۸ سانتی‌متر (میدی)' },
      { label: 'بسته‌شدن', value: 'دکمه صدفی دو ردیفه و سگک کمر' },
      { label: 'شستشو و نگهداری', value: 'خشکشویی یا شستشوی ملایم با آب سرد' },
    ],
    faqs: [
      {
        question: 'راهنمای انتخاب بین سایز ۱ و ۲ در این مدل نمونه چگونه است؟',
        answer: 'در مشخصات نمایشی، سایز ۱ مناسب فرم‌های ۳۶ تا ۳۸ و سایز ۲ مناسب فرم‌های ۴۰ تا ۴۲ با امکان پوشیدن روی شومیز یا بافت سبک است.',
      },
      {
        question: 'آیا کمربند و مچ‌بند همراه ترنچ کت عرضه می‌شود؟',
        answer: 'بله، کمربند هم‌جنس پارچه و بندهای قابل تنظیم سرآستین روی لباس نصب شده‌اند.',
      },
    ],
  },
  {
    id: 'lavis-satin-wrap',
    title: 'پیراهن میدی ساتن چپ‌وراستی لاویس مدل Velvet Rose',
    englishModel: 'Lavis Satin Wrap Dress',
    brandName: 'Lavis Collection',
    categoryId: 'dress',
    categoryLabel: 'پیراهن و مجلسی',
    image: satinDressImg,
    gallery: [satinDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'پیراهن مجلسی و نیمه‌رسمی از جنس ساتن ابریشمی مات با یقه هفت ظریف و گره کمری فرم‌دهنده.',
    fullDescription:
      'Velvet Rose با ریزش نرم پارچه ساتن و برش چپ‌وراستی، بدون نیاز به زیپ‌های سفت به زیبایی روی اندام می‌نشیند و برای مهمانی‌ها، دورهمی‌ها و استایل‌های عصرانه انتخابی شیک محسوب می‌شود. (مشخصات نمونه)',
    variants: [
      {
        id: 'satin-burgundy-s1',
        label: 'زرشکی رز · سایز ۳۶-۳۸',
        colorName: 'زرشکی رز',
        colorHex: '#881337',
        optionGroupLabel: 'سایز لباس',
        optionValue: '36 / 38 (S-M)',
        price: 3890000,
        originalPrice: 4400000,
        stock: 10,
        image: satinDressImg,
      },
      {
        id: 'satin-burgundy-s2',
        label: 'زرشکی رز · سایز ۴۰-۴۲',
        colorName: 'زرشکی رز',
        colorHex: '#881337',
        optionGroupLabel: 'سایز لباس',
        optionValue: '40 / 42 (L)',
        price: 3890000,
        originalPrice: 4400000,
        stock: 6,
        image: satinDressImg,
      },
      {
        id: 'satin-noir-s1',
        label: 'مشکی پرکلاغی · سایز ۳۶-۳۸',
        colorName: 'مشکی پرکلاغی',
        colorHex: '#111111',
        optionGroupLabel: 'سایز لباس',
        optionValue: '36 / 38 (S-M)',
        price: 3950000,
        stock: 4,
        image: satinDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن مات ابریشمی با لطافت بالا و بدن‌نمایی صفر' },
      { label: 'مدل یقه و آستین', value: 'یقه هفت چپ‌وراستی و آستین مچ‌دار دکمه‌خور' },
      { label: 'قد پیراهن', value: 'حدود ۱۲۲ سانتی‌متر' },
      { label: 'مناسب برای', value: 'مهمانی‌های عصرانه، تولد و استایل مجلسی مدرن' },
    ],
    faqs: [
      {
        question: 'آیا پارچه ساتن نیاز به آستر دارد؟',
        answer: 'در این مدل نمایشی از ساتن با گرماژ متوسط رو به بالا استفاده شده که ریزش و پوشش کامل دارد.',
      },
    ],
  },
  {
    id: 'lavis-linen-shirt',
    title: 'شومیز اورسایز لینن لاویس مدل Ivory Breeze',
    englishModel: 'Lavis Oversized Linen Shirt',
    brandName: 'Lavis Collection',
    categoryId: 'tops',
    categoryLabel: 'شومیز و بلوز',
    image: linenShirtImg,
    gallery: [linenShirtImg, silkBlouseSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'شومیز آزاد و تنفس‌پذیر از بافت لینن طبیعی با دکمه‌های صدفی، مناسب استایل مینیمال روزمره.',
    fullDescription:
      'Ivory Breeze یک پایه ضروری در کمد کپسولی بانوان است که هم به تنهایی با شلوار پارچه‌ای واید لگ و هم به‌صورت لایه‌لایه زیر کت و کاردیگان استایل می‌شود. (داده‌های نمونه)',
    variants: [
      {
        id: 'linen-ivory-sm',
        label: 'سفید عاجی · سایز S/M',
        colorName: 'سفید عاجی',
        colorHex: '#F3EFE6',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'S / M (36-40)',
        price: 1980000,
        originalPrice: 2350000,
        stock: 15,
        image: linenShirtImg,
      },
      {
        id: 'linen-ivory-lxl',
        label: 'سفید عاجی · سایز L/XL',
        colorName: 'سفید عاجی',
        colorHex: '#F3EFE6',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'L / XL (42-46)',
        price: 1980000,
        originalPrice: 2350000,
        stock: 7,
        image: linenShirtImg,
      },
      {
        id: 'linen-taupe-sm',
        label: 'بژ شنی · سایز S/M',
        colorName: 'بژ شنی',
        colorHex: '#D6C7B2',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'S / M (36-40)',
        price: 2050000,
        stock: 9,
        image: linenShirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لینن کتان طبیعی خنک و ضدحساسیت' },
      { label: 'قواره', value: 'اورسایز راحت با پایین هلالی' },
      { label: 'قد شومیز', value: 'حدود ۷۴ سانتی‌متر' },
      { label: 'شستشو', value: 'با آب ۳۰ درجه و اتوکشی در حالت نیمه‌مرطوب' },
    ],
    faqs: [
      {
        question: 'آیا شومیز لینن پس از شستشو آب‌رفت دارد؟',
        answer: 'در مشخصات نمونه، پارچه پیش‌شستشو (سنگ‌شور ملایم) شده تا با شستشوی آب سرد تغییر سایز نداشته باشد.',
      },
    ],
  },
  {
    id: 'lavis-wide-trousers',
    title: 'شلوار پارچه‌ای واید لگ پیلی‌دار لاویس مدل Charcoal Tailored',
    englishModel: 'Lavis Tailored Wide Trousers',
    brandName: 'Lavis Collection',
    categoryId: 'pants',
    categoryLabel: 'شلوار و دامن',
    image: tailoredTrousersImg,
    gallery: [tailoredTrousersImg, pleatedSkirtSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شلوار کمر بلند با دو پیلی ظریف در جلو و خط اتوی ماندگار برای استایل اداری، دانشگاهی و کژوال شیک.',
    fullDescription:
      'شلوار واید لگ Charcoal Tailored با الگوی کمر بلند، قد پا را کشیده‌تر نشان می‌دهد و با انواع شومیز، تی‌شرت ساده یا کت بلیزر به‌راحتی هماهنگ می‌شود. (مدل نمونه نمایشی)',
    variants: [
      {
        id: 'trouser-charcoal-38',
        label: 'ذغالی ملانژ · سایز ۳۸',
        colorName: 'ذغالی ملانژ',
        colorHex: '#3F3F46',
        optionGroupLabel: 'سایز شلوار',
        optionValue: 'Size 38',
        price: 2450000,
        originalPrice: 2800000,
        stock: 11,
        image: tailoredTrousersImg,
      },
      {
        id: 'trouser-charcoal-40',
        label: 'ذغالی ملانژ · سایز ۴۰',
        colorName: 'ذغالی ملانژ',
        colorHex: '#3F3F46',
        optionGroupLabel: 'سایز شلوار',
        optionValue: 'Size 40',
        price: 2450000,
        originalPrice: 2800000,
        stock: 8,
        image: tailoredTrousersImg,
      },
      {
        id: 'trouser-black-40',
        label: 'مشکی مات · سایز ۴۰',
        colorName: 'مشکی مات',
        colorHex: '#18181B',
        optionGroupLabel: 'سایز شلوار',
        optionValue: 'Size 40',
        price: 2450000,
        stock: 6,
        image: tailoredTrousersImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ دیور کشی و فاستونی لطیف بدون زانو انداختن' },
      { label: 'مدل فاق و پاچه', value: 'فاق بلند با دمپای گشاد و خط اتوی ثابت' },
      { label: 'قد شلوار', value: '۱۰۶ سانتی‌متر' },
      { label: 'جزئیات', value: 'دو جیب کاربردی در طرفین و پل کمربند' },
    ],
    faqs: [
      {
        question: 'آیا شلوار کشسانی دارد؟',
        answer: 'در نمونه توصیف‌شده، حدود ۳ درصد الیاف کشی برای راحتی هنگام نشستن در بافت پارچه وجود دارد.',
      },
    ],
  },
  {
    id: 'lavis-knit-cardigan',
    title: 'کاردیگان بافت راه‌راه لاویس مدل Cozy Cream',
    englishModel: 'Lavis Ribbed Knit Cardigan',
    brandName: 'Lavis Collection',
    categoryId: 'casual',
    categoryLabel: 'ست روزمره و بافت',
    image: knitCardiganImg,
    gallery: [knitCardiganImg, cozySetSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کاردیگان بافت کبریتی نرم با دکمه‌های هم‌رنگ و سرشانه‌های افتاده برای استایل روزمره و دخترانه.',
    fullDescription:
      'Cozy Cream با بافت لطیف و بدون پرزدهی، هم به‌عنوان لایه رویی روی تاپ و شومیز و هم به‌تنهایی با شلوار جین یا پارچه‌ای جلوه‌ای گرم و مدرن ایجاد می‌کند. (مدل نمونه)',
    variants: [
      {
        id: 'knit-cream-free',
        label: 'کرم شیری · فری‌سایز (۳۶-۴۲)',
        colorName: 'کرم شیری',
        colorHex: '#EDE6D6',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Free Size (36-42)',
        price: 2150000,
        originalPrice: 2520000,
        stock: 14,
        image: knitCardiganImg,
      },
      {
        id: 'knit-mocha-free',
        label: 'موکا روشن · فری‌سایز (۳۶-۴۲)',
        colorName: 'موکا روشن',
        colorHex: '#A68A73',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Free Size (36-42)',
        price: 2150000,
        stock: 9,
        image: knitCardiganImg,
      },
    ],
    specs: [
      { label: 'جنس الیاف (نمونه)', value: 'ترکیب نخ پنبه و اکریلیک ضدحساسیت' },
      { label: 'نوع بافت', value: 'کبریتی درشت با کشباف سرآستین' },
      { label: 'قد کار', value: '۶۰ سانتی‌متر' },
      { label: 'مراقبت شستشو', value: 'شستشوی دستی با آب سرد و خشک‌کردن روی سطح صاف' },
    ],
    faqs: [
      {
        question: 'چگونه از تغییر فرم بافت هنگام خشک‌شدن جلوگیری کنیم؟',
        answer: 'توصیه می‌شود بافت‌ها را به جای آویزان‌کردن، به‌صورت پهن روی حوله خشک کنید.',
      },
    ],
  },
  {
    id: 'lavis-blazer-noir',
    title: 'کت بلیزر دابل‌برست مزونی لاویس مدل Noir Atelier',
    englishModel: 'Lavis Noir Tailored Blazer',
    brandName: 'Lavis Collection',
    categoryId: 'manteau',
    categoryLabel: 'مانتو و کت',
    image: blazerNoirSvg,
    gallery: [blazerNoirSvg, trenchCoatImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کت بلیزر مشکی مزونی با یقه پیک‌لاپل، دکمه‌های دوردیفه و اپل ظریف سرشانه برای استایل رسمی و خاص.',
    fullDescription:
      'Noir Atelier با الهام از طراحی‌های مینیمال اتلیه، انتخابی ماندگار برای قرارهای کاری، مهمانی‌های رسمی و ست‌های تک‌رنگ زنانه است. (تصویر و مشخصات نمایشی)',
    variants: [
      {
        id: 'blazer-noir-38',
        label: 'مشکی اتلیه · سایز ۳۸',
        colorName: 'مشکی اتلیه',
        colorHex: '#111111',
        optionGroupLabel: 'سایز کت',
        optionValue: 'Size 38',
        price: 3980000,
        originalPrice: 4450000,
        stock: 7,
        image: blazerNoirSvg,
      },
      {
        id: 'blazer-noir-40',
        label: 'مشکی اتلیه · سایز ۴۰',
        colorName: 'مشکی اتلیه',
        colorHex: '#111111',
        optionGroupLabel: 'سایز کت',
        optionValue: 'Size 40',
        price: 3980000,
        stock: 5,
        image: blazerNoirSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ دبل مازراتی با آستر کامل ویسکوز' },
      { label: 'مدل یقه', value: 'پیک‌لاپل مزونی با لایی پرسی' },
      { label: 'قد کت', value: '۷۵ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا سرشانه کت اپل دارد؟',
        answer: 'بله، اپل بسیار ظریف و نرم برای ایستایی دقیق خط شانه در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'lavis-pleated-skirt',
    title: 'دامن میدی پلیسه کمرکش لاویس مدل Bordeaux Pleat',
    englishModel: 'Lavis Bordeaux Pleated Skirt',
    brandName: 'Lavis Collection',
    categoryId: 'pants',
    categoryLabel: 'شلوار و دامن',
    image: pleatedSkirtSvg,
    gallery: [pleatedSkirtSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'دامن میدی با پیلی‌های ظریف حرارتی، آستر کامل و کمرکش راحت به رنگ زرشکی لاکچری.',
    fullDescription:
      'دامن پلیسه Bordeaux Pleat در حرکت ریزش زیبایی دارد و با شومیز سفید، کاردیگان بافت یا کت بلیزر استایلی زنانه و متمایز می‌سازد. (مدل نمونه)',
    variants: [
      {
        id: 'skirt-bordeaux-free',
        label: 'زرشکی شرابی · فری‌سایز (۳۶-۴۴)',
        colorName: 'زرشکی شرابی',
        colorHex: '#9F1239',
        optionGroupLabel: 'سایز دامن',
        optionValue: 'Free Size (36-44)',
        price: 1850000,
        originalPrice: 2150000,
        stock: 16,
        image: pleatedSkirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'حریر کرپ مات همراه با آستر ساتن' },
      { label: 'قد دامن', value: '۸۵ سانتی‌متر (میدی)' },
      { label: 'تثبیت پیلی', value: 'پلیسه حرارتی مقاوم در برابر شستشو' },
    ],
    faqs: [
      {
        question: 'آیا دامن دید دارد؟',
        answer: 'خیر، به دلیل وجود آستر هم‌رنگ در زیر پارچه حریر، کاملاً پوشیده است.',
      },
    ],
  },
  {
    id: 'lavis-denim-jacket',
    title: 'کت جین استایل روزمره دخترانه لاویس مدل Urban Indigo',
    englishModel: 'Lavis Urban Denim Jacket',
    brandName: 'Lavis Collection',
    categoryId: 'manteau',
    categoryLabel: 'مانتو و کت',
    image: denimJacketSvg,
    gallery: [denimJacketSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'کت جین کتان با دوخت صنعتی ظریف، جیب‌های پاکتی و برش راحت مناسب استایل خیابانی و دخترانه.',
    fullDescription:
      'Urban Indigo یک قطعه همیشه‌مد در استایل دخترانه و روزمره است که روی پیراهن، تی‌شرت و هودی جلوه‌ای جوان‌پسند و به‌روز ایجاد می‌کند. (نمونه طراحی)',
    variants: [
      {
        id: 'denim-indigo-m',
        label: 'آبی ایندیگو · سایز M (۳۸-۴۰)',
        colorName: 'آبی ایندیگو',
        colorHex: '#4A6FA5',
        optionGroupLabel: 'سایز',
        optionValue: 'Medium (38-40)',
        price: 2680000,
        stock: 12,
        image: denimJacketSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'جین کتان ۱۲ اونس با سنگ‌شور ملایم' },
      { label: 'نوع دوخت', value: 'دوخت دو سوزنه با دکمه‌های فلزی مات' },
      { label: 'قد کت', value: '۵۸ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'lavis-silk-blouse',
    title: 'شومیز حریر پاپیون‌دار لاویس مدل Rose Silk',
    englishModel: 'Lavis Bow-Tie Silk Blouse',
    brandName: 'Lavis Collection',
    categoryId: 'tops',
    categoryLabel: 'شومیز و بلوز',
    image: silkBlouseSvg,
    gallery: [silkBlouseSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'شومیز لطیف با یقه کراواتی پاپیون‌دار و آستین‌های پفی ملایم، مناسب مهمانی و زیر کت.',
    fullDescription:
      'شومیز Rose Silk جزئیات ظریف زنانه را با پارچه سبک و ریزش‌دار ترکیب می‌کند تا در استایل رسمی و مهمانی درخشش ملایمی داشته باشید. (مدل نمونه)',
    variants: [
      {
        id: 'silk-rose-38',
        label: 'صورتی پودری · سایز ۳۶-۴۰',
        colorName: 'صورتی پودری',
        colorHex: '#F472B6',
        optionGroupLabel: 'سایز',
        optionValue: 'Size 36-40',
        price: 1790000,
        originalPrice: 2080000,
        stock: 18,
        image: silkBlouseSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'حریر ژورژت لطیف' },
      { label: 'جزئیات یقه', value: 'بند یقه قابل گره به‌صورت پاپیون یا آزاد' },
      { label: 'آستین', value: 'آستین بلند با مچ دکمه‌دار' },
    ],
    faqs: [],
  },
  {
    id: 'lavis-cozy-set',
    title: 'ست بلوز و شلوار دورس روزمره لاویس مدل Everyday Stone',
    englishModel: 'Lavis Everyday Lounge Set',
    brandName: 'Lavis Collection',
    categoryId: 'casual',
    categoryLabel: 'ست روزمره و بافت',
    image: cozySetSvg,
    gallery: [cozySetSvg],
    hasVariants: true,
    shortDescription:
      'ست دو تکه دورس سه‌نخ پنبه‌ای با برش ریلکس برای پیاده‌روی، سفر و استایل روزانه.',
    fullDescription:
      'ست Everyday Stone با بافت پنبه‌ای تنفس‌پذیر و تن‌خور راحت، بهترین همراه برای روزهای پرمشغله و استایل‌های مینیمال شهری است. (مدل نمونه)',
    variants: [
      {
        id: 'cozy-stone-sm',
        label: 'طوسی سنگی · سایز ۱ (۳۶-۴۰)',
        colorName: 'طوسی سنگی',
        colorHex: '#A8A29E',
        optionGroupLabel: 'سایز ست',
        optionValue: 'Size 1 (S-M)',
        price: 2790000,
        originalPrice: 3200000,
        stock: 9,
        image: cozySetSvg,
      },
      {
        id: 'cozy-stone-lxl',
        label: 'طوسی سنگی · سایز ۲ (۴۲-۴۶)',
        colorName: 'طوسی سنگی',
        colorHex: '#A8A29E',
        optionGroupLabel: 'سایز ست',
        optionValue: 'Size 2 (L-XL)',
        price: 2790000,
        stock: 5,
        image: cozySetSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه‌نخ پنبه بدون پرزدهی' },
      { label: 'اقلام ست', value: 'بلوز یقه گرد کشباف + شلوار راسته کمرکش' },
      { label: 'کاربرد', value: 'استایل کژوال روزمره، سفر و دورهمی دوستانه' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
