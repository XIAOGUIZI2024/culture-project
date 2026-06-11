'use client';

import { useTranslations, useLocale } from 'next-intl';
import { useState } from 'react';

interface VideoInfoProps {
  video: {
    id: string;
    titleZh: string;
    titleEn: string;
    descZh: string;
    descEn: string;
    views: number;
    likes: number;
    authorZh: string;
    authorEn: string;
    createdAt: string;
    category: {
      slug: string;
      nameZh: string;
      nameEn: string;
    };
  };
}

export default function VideoInfo({ video }: VideoInfoProps) {
  const t = useTranslations('video');
  const locale = useLocale();
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(video.likes);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const title = locale === 'zh' ? video.titleZh : video.titleEn;
  const desc = locale === 'zh' ? video.descZh : video.descEn;
  const author = locale === 'zh' ? video.authorZh : video.authorEn;
  const categoryName = locale === 'zh' ? video.category.nameZh : video.category.nameEn;

  const handleLike = async () => {
    try {
      const res = await fetch('/api/likes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoId: video.id }),
      });
      const data = await res.json();
      setLiked(data.liked);
      setLikeCount((prev) => (data.liked ? prev + 1 : prev - 1));
    } catch {
      // Fallback: toggle locally
      setLiked(!liked);
      setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    if (locale === 'zh') {
      return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
    }
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <>
      <section className="max-w-[960px] mx-auto px-8 pt-16 pb-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
          <div>
            <p className="text-[0.7rem] tracking-[0.15em] uppercase text-vermilion mb-2">
              {categoryName}
            </p>
            <h1 className="font-display text-2xl lg:text-3xl font-bold text-rice leading-tight">
              {title}
            </h1>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {/* Like button */}
            <button
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-4 py-2 rounded text-sm font-medium border transition-all duration-200 ${
                liked
                  ? 'bg-vermilion/15 border-vermilion text-vermilion'
                  : 'text-paper bg-white/6 border-white/8 hover:bg-white/10 hover:border-white/15'
              }`}
            >
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                <path d="M8 14s-5.5-3.5-5.5-7.5C2.5 4 4 2.5 5.75 2.5 6.88 2.5 7.88 3.13 8 4c.13-.87 1.13-1.5 2.25-1.5C12 2.5 13.5 4 13.5 6.5 13.5 10.5 8 14 8 14z" />
              </svg>
              {likeCount}
            </button>
            {/* Share button */}
            <button
              onClick={() => setShareOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded text-sm font-medium text-paper bg-white/6 border border-white/8 hover:border-gold hover:text-gold transition-all duration-200"
            >
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                <path d="M12.5 10a2.5 2.5 0 00-2 1l-4.5-2.5a2.5 2.5 0 000-1L10.5 5a2.5 2.5 0 10-.75-1.35L5.5 6.15a2.5 2.5 0 100 3.7l4.25 2.5A2.5 2.5 0 1012.5 10z" />
              </svg>
              {t('share')}
            </button>
            {/* Download button */}
            <a
              href={`/api/videos/download?id=${video.id}`}
              className="flex items-center gap-1.5 px-4 py-2 rounded text-sm font-medium text-paper bg-white/6 border border-white/8 hover:border-gold hover:text-gold transition-all duration-200"
            >
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                <path d="M8 1v9M4 7l4 4 4-4M2 13h12" />
              </svg>
              {t('download')}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-8 text-xs text-paper/50 pb-8 border-b border-gold/10">
          <span>{video.views.toLocaleString()} {locale === 'zh' ? '次观看' : 'views'}</span>
          <span>{formatDate(video.createdAt)}</span>
          <span>{locale === 'zh' ? '拍摄：' : 'By: '}{author}</span>
        </div>

        <p className="mt-8 text-sm leading-loose text-paper/70 max-w-[680px]">
          {desc}
        </p>
      </section>

      {/* Share Modal */}
      {shareOpen && (
        <div className="fixed inset-0 z-[200] bg-black/70 flex items-center justify-center" onClick={() => setShareOpen(false)}>
          <div className="bg-night border border-gold/20 rounded-2xl p-10 w-[90%] max-w-[440px]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-xl font-bold text-rice">{t('shareTitle')}</h3>
              <button onClick={() => setShareOpen(false)} className="text-xs text-paper/50 hover:opacity-80">{t('shareClose')}</button>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={typeof window !== 'undefined' ? window.location.href : ''}
                readOnly
                className="flex-1 px-3.5 py-2.5 bg-white/6 border border-white/10 rounded text-rice text-sm font-body"
              />
              <button
                onClick={handleCopy}
                className="px-5 py-2.5 bg-gold text-ink font-bold text-sm rounded tracking-wider"
              >
                {copied ? t('shareCopied') : t('shareCopy')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
