import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        <span
          className={`inline-flex items-center justify-center rounded-xl bg-white overflow-hidden shrink-0 ${
            compact ? 'px-2 py-0.5 h-8' : 'px-2.5 py-0.5 h-10'
          } ${isLightText ? 'shadow-xs' : 'border border-[var(--brand-border)]'}`}
        >
          <img
            src={BRAND.logoUrl}
            alt={`${BRAND.persianName} — ${BRAND.latinName}`}
            className="h-full w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </span>

        {!compact && (
          <span className="flex flex-col leading-none text-right">
            <span
              className={`font-extrabold tracking-tight text-base ${
                isLightText ? 'text-white' : 'text-[var(--brand-text)]'
              }`}
            >
              {BRAND.persianName}
            </span>
            <span
              className={`text-[10px] font-medium mt-1 ${
                isLightText ? 'text-zinc-300' : 'text-[var(--brand-muted)]'
              }`}
            >
              {BRAND.domainTitle}
            </span>
          </span>
        )}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.14em] mt-1 ${
              isLightText ? 'text-zinc-300' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
