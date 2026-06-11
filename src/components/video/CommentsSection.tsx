'use client';

import { useTranslations, useLocale } from 'next-intl';
import { useState } from 'react';

interface Comment {
  id: string;
  content: string;
  author: string;
  likes: number;
  createdAt: string;
}

interface CommentsSectionProps {
  videoId: string;
  initialComments: Comment[];
}

export default function CommentsSection({ videoId, initialComments }: CommentsSectionProps) {
  const t = useTranslations('video');
  const locale = useLocale();
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || submitting) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: newComment.trim(),
          videoId,
        }),
      });

      if (res.ok) {
        const comment = await res.json();
        setComments([comment, ...comments]);
        setNewComment('');
      }
    } catch {
      // Handle error silently
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (locale === 'zh') {
      if (days === 0) return '今天';
      if (days === 1) return '1 天前';
      if (days < 7) return `${days} 天前`;
      if (days < 30) return `${Math.floor(days / 7)} 周前`;
      return `${Math.floor(days / 30)} 月前`;
    } else {
      if (days === 0) return 'today';
      if (days === 1) return '1 day ago';
      if (days < 7) return `${days} days ago`;
      if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
      return `${Math.floor(days / 30)} months ago`;
    }
  };

  return (
    <section className="max-w-[960px] mx-auto px-8 py-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-display text-xl font-bold text-rice">{t('comments')}</h2>
        <span className="text-xs text-gold/80">{comments.length} {locale === 'zh' ? '条' : ''}</span>
      </div>

      {/* Comment form */}
      <form onSubmit={handleSubmit} className="flex gap-4 mb-10">
        <div className="w-10 h-10 rounded-full bg-gold-dim border border-gold/20 shrink-0 flex items-center justify-center text-xs text-gold">
          {locale === 'zh' ? '你' : 'U'}
        </div>
        <div className="flex-1">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder={t('commentPlaceholder')}
            rows={2}
            className="w-full px-4 py-3 bg-white/4 border border-white/10 rounded-lg text-rice font-body text-sm resize-vertical min-h-[48px] focus:outline-none focus:border-gold transition-colors placeholder:text-paper/30"
          />
        </div>
        <button
          type="submit"
          disabled={submitting || !newComment.trim()}
          className="self-end px-6 py-2.5 bg-gold text-ink font-bold text-sm tracking-wider rounded hover:translate-y-[-1px] hover:shadow-[0_4px_16px_rgba(201,169,110,0.3)] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {t('commentSubmit')}
        </button>
      </form>

      {/* Comment list */}
      <div className="flex flex-col gap-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-4 pb-6 border-b border-white/4">
            <div className="w-9 h-9 rounded-full bg-night border border-gold/15 shrink-0 flex items-center justify-center text-[0.7rem] text-gold">
              {comment.author.charAt(0)}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-rice mb-0.5">
                {comment.author}
                <span className="text-[0.7rem] text-paper/40 ml-2 font-normal">{formatTime(comment.createdAt)}</span>
              </p>
              <p className="text-sm text-paper/70 leading-relaxed">{comment.content}</p>
              <div className="flex gap-4 mt-2">
                <button className="text-[0.7rem] text-paper/40 flex items-center gap-1 hover:text-gold hover:opacity-80 transition-all">
                  <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3">
                    <path d="M8 14s-5.5-3.5-5.5-7.5C2.5 4 4 2.5 5.75 2.5 6.88 2.5 7.88 3.13 8 4c.13-.87 1.13-1.5 2.25-1.5C12 2.5 13.5 4 13.5 6.5 13.5 10.5 8 14 8 14z" />
                  </svg>
                  {comment.likes}
                </button>
                <button className="text-[0.7rem] text-paper/40 hover:text-gold hover:opacity-80 transition-all">
                  {t('commentReply')}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
