'use client';

import { useTranslations } from 'next-intl';
import VideoCard from '@/components/ui/VideoCard';

interface Video {
  id: string;
  titleZh: string;
  titleEn: string;
  thumbnail: string;
  duration: string;
  views: number;
  likes: number;
  category: {
    id: string;
    slug: string;
    nameZh: string;
    nameEn: string;
  };
}

export default function FeaturedSection({ videos }: { videos: Video[] }) {
  const t = useTranslations('featured');

  return (
    <section id="featured" className="py-24">
      <div className="container mx-auto max-w-[1280px] px-8">
        <p className="text-xs tracking-[0.2em] uppercase text-gold mb-3">{t('label')}</p>
        <h2 className="font-display text-3xl lg:text-4xl font-bold text-rice mb-16">{t('title')}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <VideoCard key={video.id} {...video} />
          ))}
        </div>
      </div>
    </section>
  );
}
