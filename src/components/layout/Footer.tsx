'use client';

import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="py-16 border-t border-gold/10">
      <div className="container mx-auto max-w-[1280px] px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div>
          <p className="font-display text-base text-gold tracking-widest">岭南遗韵</p>
          <p className="text-xs text-paper/40 mt-1">{t('copy')}</p>
        </div>
        <ul className="flex gap-8 list-none">
          <li>
            <a href="#" className="text-xs text-paper/50 hover:text-gold hover:opacity-100 transition-opacity duration-200">
              {t('about')}
            </a>
          </li>
          <li>
            <a href="#" className="text-xs text-paper/50 hover:text-gold hover:opacity-100 transition-opacity duration-200">
              {t('contact')}
            </a>
          </li>
          <li>
            <a href="#" className="text-xs text-paper/50 hover:text-gold hover:opacity-100 transition-opacity duration-200">
              {t('privacy')}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
