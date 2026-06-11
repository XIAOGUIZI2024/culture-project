'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import { useState } from 'react';

export default function Navigation() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleLocale = () => {
    const nextLocale = locale === 'zh' ? 'en' : 'zh';
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-4 bg-gradient-to-b from-ink/95 to-transparent backdrop-blur-sm transition-background duration-300">
      <div className="container mx-auto max-w-[1280px] px-8 flex items-center justify-between">
        <Link href="/" className="font-display text-2xl font-black text-gold tracking-widest">
          岭南遗韵<span className="font-normal text-rice text-sm ml-2 tracking-wider align-middle">Lingnan Heritage</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          <li>
            <Link href="/#categories" className="nav-link">
              {t('explore')}
            </Link>
          </li>
          <li>
            <Link href="/#featured" className="nav-link">
              {t('featured')}
            </Link>
          </li>
          <li>
            <Link href="/#latest" className="nav-link">
              {t('latest')}
            </Link>
          </li>
          <li>
            <Link href="/ai-assistant" className="nav-link">
              {t('ai')}
            </Link>
          </li>
          <li>
            <button
              onClick={toggleLocale}
              className="text-xs px-3 py-1 border border-gold rounded-full text-gold tracking-widest hover:bg-gold hover:text-ink transition-all duration-200"
            >
              EN / 中
            </button>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex flex-col gap-1 p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="打开菜单"
        >
          <span className="block w-5 h-0.5 bg-rice rounded"></span>
          <span className="block w-5 h-0.5 bg-rice rounded"></span>
          <span className="block w-5 h-0.5 bg-rice rounded"></span>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-ink/95 backdrop-blur-sm border-b border-gold/10 py-4">
          <div className="container mx-auto max-w-[1280px] px-8 flex flex-col gap-4">
            <Link href="/#categories" className="text-paper/70 hover:text-gold transition-colors" onClick={() => setMobileOpen(false)}>
              {t('explore')}
            </Link>
            <Link href="/#featured" className="text-paper/70 hover:text-gold transition-colors" onClick={() => setMobileOpen(false)}>
              {t('featured')}
            </Link>
            <Link href="/#latest" className="text-paper/70 hover:text-gold transition-colors" onClick={() => setMobileOpen(false)}>
              {t('latest')}
            </Link>
            <Link href="/ai-assistant" className="text-paper/70 hover:text-gold transition-colors" onClick={() => setMobileOpen(false)}>
              {t('ai')}
            </Link>
            <button
              onClick={() => { toggleLocale(); setMobileOpen(false); }}
              className="text-xs px-3 py-1 border border-gold rounded-full text-gold tracking-widest hover:bg-gold hover:text-ink transition-all duration-200 w-fit"
            >
              EN / 中
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
