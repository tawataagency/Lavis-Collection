export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const BASE_PATH = import.meta.env.BASE_URL ?? '/';

export const BRAND: BrandConfig = {
  id: 'lavis',
  persianName: 'لاویس',
  latinName: 'Lavis Collection',
  domainTitle: 'پوشاک زنانه و دخترانه',
  slogan: 'استایل خاص، به امضای تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی لاویس (Lavis Collection) برای ارائه انواع پوشاک زنانه و دخترانه، مانتو و کت‌های مدرن، پیراهن‌های مجلسی و استایل‌های روزمره مطابق با ترندهای روز.',
  previewNotice: 'پیش‌نمایش طراحی؛ مدل‌ها، قیمت‌ها و موجودی نمایشی و نمونه هستند.',
  logoUrl: `${BASE_PATH}assets/aistudio/895621609_17915448519552989_6539926365965854340_n_4b5b5067.jpg`,
  palette: {
    primary: '#9f1239',
    primaryHover: '#881337',
    primarySoft: 'rgba(159, 18, 57, 0.09)',
    secondary: '#15803d',
    background: '#fafafa',
    surface: '#ffffff',
    surfaceAlt: '#f4f4f5',
    text: '#111111',
    muted: '#66666e',
    border: '#e4e4e7',
    dark: '#111111',
    darkElevated: '#1d1d20',
  },
  searchKeywords: [
    'ترنچ کت',
    'پیراهن ساتن',
    'شومیز لینن',
    'شلوار واید لگ',
    'کاردیگان بافت',
    'کت بلیزر',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
