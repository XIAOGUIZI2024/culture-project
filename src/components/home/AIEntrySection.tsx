'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function AIEntrySection() {
  const t = useTranslations('ai');

  return (
    <section className="py-24 text-center">
      <div className="container mx-auto max-w-[1280px] px-8">
        <div className="relative p-16 rounded-2xl bg-gradient-to-br from-gold/8 to-vermilion/5 border border-gold/20 overflow-hidden">
          {/* Decorative glow */}
          <div className="absolute -top-1/2 -right-[20%] w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(201,169,110,0.06)_0%,transparent_70%)] rounded-full"></div>

          <div className="relative z-10">
            <div className="w-14 h-14 mx-auto mb-8 rounded-full bg-gold-dim border border-gold flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-gold">
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
            <h2 className="font-display text-2xl font-bold text-rice mb-2">{t('title')}</h2>
            <p className="text-sm text-paper/60 max-w-[480px] mx-auto mb-8 leading-relaxed">
              {t('desc')}
            </p>
            <Link
              href="/ai-assistant"
              className="inline-flex items-center gap-2 px-7 py-3 border border-gold rounded text-gold text-sm font-medium tracking-wider hover:bg-gold hover:text-ink transition-all duration-200"
            >
              {t('cta')}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M6.5 3.5L11 8l-4.5 4.5L5.4 11.4 8.8 8 5.4 4.6z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
