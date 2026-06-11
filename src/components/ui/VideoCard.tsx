'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';

interface VideoCardProps {
  id: string;
  titleZh: string;
  titleEn: string;
  thumbnail: string;
  duration: string;
  views: number;
  likes: number;
  category?: {
    slug: string;
    nameZh: string;
    nameEn: string;
  };
  compact?: boolean;
}

export default function VideoCard({ id, titleZh, titleEn, thumbnail, duration, views, likes, category, compact = false }: VideoCardProps) {
  const locale = useLocale();
  const title = locale === 'zh' ? titleZh : titleEn;
  const categoryName = category ? (locale === 'zh' ? category.nameZh : category.nameEn) : '';

  const formatCount = (n: number) => {
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return n.toString();
  };

  return (
    <Link href={`/video/${id}`} className="group block">
      <div className="rounded-xl overflow-hidden bg-night border border-gold/8 group-hover:translate-y-[-4px] group-hover:border-gold/30 group-hover:shadow-[0_16px_48px_rgba(0,0,0,0.3)] transition-all duration-300">
        {/* Thumbnail */}
        <div className="relative aspect-video bg-ink overflow-hidden">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
          />
          <span className="absolute bottom-2 right-2 bg-black/75 text-rice text-[0.7rem] px-2 py-0.5 rounded tracking-wider">
            {duration}
          </span>
          {/* Play button on hover */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gold/85 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
            <svg viewBox="0 0 24 24" fill="#1A1A2E" className="w-[18px] h-[18px] ml-0.5">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Body */}
        <div className={`px-4 ${compact ? 'py-2' : 'py-4'}`}>
          {categoryName && (
            <p className="text-[0.65rem] tracking-[0.15em] uppercase text-vermilion mb-1">
              {categoryName}
            </p>
          )}
          <h3 className={`font-display font-bold text-rice leading-snug ${compact ? 'text-sm' : 'text-base'}`}>
            {title}
          </h3>
          {!compact && (
            <div className="flex items-center gap-4 mt-2 text-xs text-paper/50">
              <span className="flex items-center gap-1">
                <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                  <path d="M8 3C4.5 3 1.5 5.5 0 8c1.5 2.5 4.5 5 8 5s6.5-2.5 8-5c-1.5-2.5-4.5-5-8-5zm0 8a3 3 0 110-6 3 3 0 010 6z" />
                </svg>
                {formatCount(views)}
              </span>
              <span className="flex items-center gap-1">
                <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                  <path d="M8 1l2.2 4.5L15 6.2l-3.5 3.4.8 4.9L8 12.2 3.7 14.5l.8-4.9L1 6.2l4.8-.7z" />
                </svg>
                {formatCount(likes)}
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
