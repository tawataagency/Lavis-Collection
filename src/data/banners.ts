import type { CategoryId } from './categories';

import heroLavisImg from '../assets/images/hero_lavis_collection_1796804683446.jpg';
import trenchCoatImg from '../assets/images/product_trench_coat_1796804685155.jpg';
import satinDressImg from '../assets/images/product_satin_dress_1796804683937.jpg';
import linenShirtImg from '../assets/images/product_linen_shirt_1796804683982.jpg';
import tailoredTrousersImg from '../assets/images/product_tailored_trousers_1796804684355.jpg';
import knitCardiganImg from '../assets/images/product_knit_cardigan_1796804685840.jpg';
import blazerNoirSvg from '../assets/images/product_blazer_noir.svg';
import pleatedSkirtSvg from '../assets/images/product_pleated_skirt.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-collection',
    eyebrow: 'کالکشن جدید پوشاک لاویس',
    title: 'استایل مدرن، دوخت متمایز',
    subtitle: 'ترنچ کت‌ها و بلیزرهای طراحی‌شده برای بانوان خوش‌سلیقه — استایل خاص، به امضای تو',
    ctaLabel: 'مشاهده ترنچ کت',
    targetProductId: 'lavis-trench-sand',
    image: heroLavisImg,
    gradientBg: 'from-[#111111] via-[#1d1d20] to-[#27272a]',
  },
  {
    id: 'slide-satin',
    eyebrow: 'لاین مجلسی و عصرانه',
    title: 'پیراهن‌های ساتن Velvet Rose',
    subtitle: 'ریزش نرم پارچه ابریشمی، برش چپ‌وراستی و رنگ‌های خاص مطابق با ترندهای روز',
    ctaLabel: 'بررسی پیراهن ساتن',
    targetProductId: 'lavis-satin-wrap',
    image: satinDressImg,
    gradientBg: 'from-[#111111] via-[#3f0d1e] to-[#18181b]',
  },
  {
    id: 'slide-capsule',
    eyebrow: 'کمد کپسولی روزمره',
    title: 'شومیزهای لینن و شلوار واید لگ',
    subtitle: 'ترکیب‌های مینیمال، خنک و کاربردی برای استایل دانشگاهی، کاری و قرارهای دوستانه',
    ctaLabel: 'مشاهده شومیز و بلوز',
    targetCategory: 'tops',
    image: linenShirtImg,
    gradientBg: 'from-[#111111] via-[#27272a] to-[#3f3f46]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-manteau',
    tag: 'مانتو و کت مزونی',
    title: 'ترنچ کت و بلیزر',
    subtitle: 'برش استاندارد و ایستایی شیک',
    categoryId: 'manteau',
    image: trenchCoatImg,
    surfaceGradient: 'from-[#111111] via-[#1f1f23] to-[#3f3f46]',
  },
  {
    id: 'quad-dress',
    tag: 'استایل مهمانی',
    title: 'پیراهن‌های ساتن',
    subtitle: 'درخشش ظریف در مهمانی‌ها',
    categoryId: 'dress',
    image: satinDressImg,
    surfaceGradient: 'from-[#18181b] via-[#4c0519] to-[#111111]',
  },
  {
    id: 'quad-pants',
    tag: 'الگوهای ترند',
    title: 'شلوار و دامن پلیسه',
    subtitle: 'کمر بلند و فرم‌دهی متعادل',
    categoryId: 'pants',
    image: tailoredTrousersImg,
    surfaceGradient: 'from-[#111111] via-[#27272a] to-[#18181b]',
  },
  {
    id: 'quad-casual',
    tag: 'راحتی شیک',
    title: 'کاردیگان و ست روزمره',
    subtitle: 'بافت‌های لطیف و دورس پنبه',
    categoryId: 'casual',
    image: knitCardiganImg,
    surfaceGradient: 'from-[#1d1d20] via-[#3f3f46] to-[#111111]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-atelier', name: 'Lavis Atelier', subtitle: 'مانتو و کت‌های مزونی' },
  { id: 'c-satin', name: 'Velvet & Silk', subtitle: 'پیراهن‌های مجلسی خاص' },
  { id: 'c-linen', name: 'Linen Breeze', subtitle: 'شومیزهای خنک روزمره' },
  { id: 'c-tailored', name: 'Wide Tailored', subtitle: 'شلوارهای پیلی‌دار و واید' },
  { id: 'c-denim', name: 'Urban Denim', subtitle: 'استایل جین دخترانه' },
  { id: 'c-knit', name: 'Cozy Knit', subtitle: 'کاردیگان و بافت لطیف' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-capsule', name: 'Capsule Edit', subtitle: 'ست‌های مینیمال کمد' },
  { id: 'c-monochrome', name: 'Noir & Ivory', subtitle: 'طراحی‌های کلاسیک سیاه و سفید' },
  { id: 'c-bordeaux', name: 'Rose Edit', subtitle: 'پالت رنگ‌های ترند فصل' },
  { id: 'c-everyday', name: 'Everyday Chic', subtitle: 'پوشاک راحت و مدرن' },
  { id: 'c-pleat', name: 'Pleat Studio', subtitle: 'دامن‌های پلیسه حرارتی' },
  { id: 'c-lounge', name: 'Stone Lounge', subtitle: 'ست‌های دورس پنبه‌ای' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-manteau',
    title: 'مانتو، ترنچ کت و بلیزر مزونی',
    subtitle: 'مدل‌های خوش‌دوخت برای استایل رسمی و شهری',
    categoryId: 'manteau',
    image: blazerNoirSvg,
  },
  {
    id: 'spot-pants',
    title: 'شلوارهای واید لگ و دامن پلیسه',
    subtitle: 'هماهنگی آسان با شومیز و کت‌های کالکشن لاویس',
    categoryId: 'pants',
    image: pleatedSkirtSvg,
  },
];
