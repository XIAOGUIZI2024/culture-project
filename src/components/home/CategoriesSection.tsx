'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';

interface Category {
  id: string;
  slug: string;
  nameZh: string;
  nameEn: string;
  image: string;
  _count?: { videos: number };
}

export default function CategoriesSection({ categories }: { categories: Category[] }) {
  const t = useTranslations('categories');
  const locale = useLocale();

  const categoryLabels: Record<string, string> = {
    opera: t('opera'),
    'lion-dance': t('lion'),
    embroidery: t('embroidery'),
    ceramics: t('ceramics'),
    'paper-cutting': t('paperCut'),
  };

  return (
    <section id="categories" className="py-24">
      <div className="container mx-auto max-w-[1280px] px-8">
        <p className="text-xs tracking-[0.2em] uppercase text-gold mb-3">{t('label')}</p>
        <h2 className="font-display text-3xl lg:text-4xl font-bold text-rice mb-16">{t('title')}</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/?category=${cat.slug}#featured`}
              className="group relative overflow-hidden rounded-xl aspect-[3/4] cursor-pointer"
            >
              <img
                src={cat.image}
                alt={locale === 'zh' ? cat.nameZh : cat.nameEn}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-display text-lg font-bold text-rice group-hover:text-gold transition-colors">
                  {categoryLabels[cat.slug] || (locale === 'zh' ? cat.nameZh : cat.nameEn)}
                </h3>
                <p className="text-xs text-paper/50 mt-1">
                  {(cat._count?.videos || 0)} {locale === 'zh' ? '个视频' : 'videos'}
                </p>
              </div>
              {/* Gold border on hover */}
              <div className="absolute inset-0 border-2 border-gold/0 group-hover:border-gold/40 rounded-xl transition-all duration-300"></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
