'use client';

import { useTranslations, useLocale } from 'next-intl';

export default function HeroSection() {
  const t = useTranslations('hero');
  const locale = useLocale();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(184,67,47,0.08)_0%,transparent_60%),radial-gradient(ellipse_at_80%_30%,rgba(201,169,110,0.06)_0%,transparent_50%),linear-gradient(180deg,var(--ink)_0%,var(--night)_100%)]"></div>

      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 L55 30 L30 55 L5 30 Z' fill='none' stroke='%23C9A96E' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto max-w-[1280px] px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-20">
        <div className="max-w-[560px]">
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">
            {t('eyebrow')}
          </p>
          <h1 className="font-display text-5xl lg:text-7xl font-black leading-tight text-rice mb-8">
            {t('title1')}<em className="not-italic text-gold">{t('title2')}</em>{t('title3')}
          </h1>
          <p className="text-base text-paper/70 leading-loose mb-16 max-w-[440px]">
            {t('desc')}
          </p>
          <a
            href="#featured"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-ink font-bold text-sm tracking-wider rounded hover:translate-y-[-2px] hover:shadow-[0_8px_24px_rgba(201,169,110,0.3)] transition-all duration-200"
          >
            {t('cta')}
            <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1">
              <path d="M6.5 3.5L11 8l-4.5 4.5L5.4 11.4 8.8 8 5.4 4.6z" />
            </svg>
          </a>
        </div>

        {/* Video preview */}
        <div className="relative rounded-2xl overflow-hidden aspect-video bg-night shadow-[0_24px_80px_rgba(0,0,0,0.4)] border border-gold/15">
          <img
            src="https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80"
            alt={locale === 'zh' ? '岭南文化视频预览' : 'Lingnan culture video preview'}
            className="w-full h-full object-cover"
          />
          <button
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[72px] h-[72px] rounded-full bg-gold/90 flex items-center justify-center hover:scale-108 hover:bg-gold transition-all duration-200"
            aria-label={locale === 'zh' ? '播放视频' : 'Play video'}
          >
            <svg viewBox="0 0 24 24" fill="#1A1A2E" className="w-6 h-6 ml-[3px]">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gold/50 text-[0.625rem] tracking-[0.2em] animate-float">
        <span>{t('scroll')}</span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
          <path d="M6 8L1 3h10z" />
        </svg>
      </div>
    </section>
  );
}
