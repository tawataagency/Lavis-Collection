export type CategoryId =
  | 'all'
  | 'manteau'
  | 'dress'
  | 'tops'
  | 'pants'
  | 'casual';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام مدل‌های کالکشن پوشاک زنانه و دخترانه لاویس',
  },
  {
    id: 'manteau',
    title: 'مانتو و کت',
    shortTitle: 'مانتو و کت',
    description: 'ترنچ کت‌های مدرن، بلیزرهای مزونی و کت‌های کژوال دخترانه',
  },
  {
    id: 'dress',
    title: 'پیراهن و مجلسی',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های میدی ساتن، مدل‌های خاص و استایل‌های مهمانی',
  },
  {
    id: 'tops',
    title: 'شومیز و بلوز',
    shortTitle: 'شومیز',
    description: 'شومیزهای لینن تنفس‌پذیر و بلوزهای حریر با دوخت ظریف',
  },
  {
    id: 'pants',
    title: 'شلوار و دامن',
    shortTitle: 'شلوار و دامن',
    description: 'شلوارهای پارچه‌ای واید لگ، پیلی‌دار و دامن‌های پلیسه میدی',
  },
  {
    id: 'casual',
    title: 'ست روزمره و بافت',
    shortTitle: 'روزمره',
    description: 'کاردیگان‌های بافت لطیف و ست‌های راحت برای استایل روزانه',
  },
];
