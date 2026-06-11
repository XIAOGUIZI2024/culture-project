'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';

interface Video {
  id: string;
  titleZh: string;
  titleEn: string;
  thumbnail: string;
  duration: string;
  views: number;
  likes: number;
  status: string;
  createdAt: string;
  category: {
    id: string;
    slug: string;
    nameZh: string;
    nameEn: string;
  };
}

interface Stats {
  totalVideos: number;
  totalViews: number;
  totalLikes: number;
  totalComments: number;
  thisMonthVideos: number;
}

export default function AdminDashboard() {
  const t = useTranslations('admin');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'videos' | 'comments'>('dashboard');
  const [stats, setStats] = useState<Stats | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [editVideo, setEditVideo] = useState<Video | null>(null);

  // Fetch stats
  useEffect(() => {
    if (activeTab === 'dashboard') {
      fetch('/api/admin/stats')
        .then((res) => res.json())
        .then(setStats)
        .catch(() => {});
    }
  }, [activeTab]);

  // Fetch videos
  useEffect(() => {
    if (activeTab === 'videos') {
      fetch('/api/videos?status=published&status=draft&limit=50')
        .then((res) => res.json())
        .then((data) => setVideos(data.videos || []))
        .catch(() => {});
    }
  }, [activeTab]);

  const handleDelete = async (id: string) => {
    if (!confirm(t('deleteConfirm'))) return;
    await fetch(`/api/videos/${id}`, { method: 'DELETE' });
    setVideos(videos.filter((v) => v.id !== id));
  };

  const formatCount = (n: number) => {
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return n.toString();
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 bg-surface border-r border-border-custom flex flex-col py-6">
        <p className="px-6 font-display text-lg font-black text-gold tracking-wider mb-1">岭南遗韵</p>
        <p className="px-6 text-[0.65rem] text-paper/35 tracking-[0.15em] uppercase mb-10">{t('adminRole')}</p>
        <ul className="list-none flex-1">
          {(['dashboard', 'videos', 'comments'] as const).map((tab) => (
            <li key={tab}>
              <button
                onClick={() => setActiveTab(tab)}
                className={`w-full flex items-center gap-2 px-6 py-2.5 text-sm transition-all duration-200 ${
                  activeTab === tab
                    ? 'text-gold bg-gold-dim border-r-2 border-gold'
                    : 'text-paper/55 hover:opacity-90 hover:bg-white/3'
                }`}
              >
                {tab === 'dashboard' && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
                  </svg>
                )}
                {tab === 'videos' && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                    <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" />
                  </svg>
                )}
                {tab === 'comments' && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                  </svg>
                )}
                {tab === 'dashboard' ? t('dashboard') : tab === 'videos' ? t('videoManage') : t('commentManage')}
              </button>
            </li>
          ))}
        </ul>
        <div className="px-6 pt-6 border-t border-border-custom">
          <button
            onClick={() => {
              fetch('/api/admin/logout', { method: 'POST' });
              window.location.reload();
            }}
            className="flex items-center gap-2 text-sm text-paper/40 hover:text-vermilion hover:opacity-80 transition-all"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            {t('logout')}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-10 py-6 border-b border-border-custom">
          <h1 className="font-display text-xl font-bold text-rice">
            {activeTab === 'dashboard' ? t('dashboard') : activeTab === 'videos' ? t('videoManage') : t('commentManage')}
          </h1>
          {activeTab === 'videos' && (
            <button
              onClick={() => setUploadOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-gold text-ink font-bold text-sm rounded hover:shadow-[0_4px_16px_rgba(201,169,110,0.3)] transition-shadow"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              {t('uploadVideo')}
            </button>
          )}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && stats && (
          <div className="p-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: t('totalVideos'), value: stats.totalVideos, change: t('thisMonth', { count: stats.thisMonthVideos }) },
                { label: t('totalViews'), value: formatCount(stats.totalViews), change: '' },
                { label: t('totalLikes'), value: formatCount(stats.totalLikes), change: '' },
                { label: t('totalComments'), value: stats.totalComments, change: '' },
              ].map((stat, i) => (
                <div key={i} className="p-6 bg-surface border border-border-custom rounded-lg">
                  <p className="text-[0.7rem] tracking-[0.1em] uppercase text-paper/40 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-rice tabular-nums">{stat.value}</p>
                  {stat.change && <p className="text-[0.7rem] text-gold mt-1">{stat.change}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Videos Tab */}
        {activeTab === 'videos' && (
          <div className="px-10 py-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm font-semibold text-rice">{t('allVideos')}</h2>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="px-3.5 py-2 bg-white/4 border border-white/8 rounded text-rice font-body text-sm w-60 focus:outline-none focus:border-gold placeholder:text-paper/25"
              />
            </div>
            <div className="bg-surface border border-border-custom rounded-lg overflow-hidden">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left px-4 py-3 text-[0.7rem] font-medium tracking-[0.1em] uppercase text-paper/40 border-b border-border-custom">{t('videoTitle').replace('视频', '')}</th>
                    <th className="text-left px-4 py-3 text-[0.7rem] font-medium tracking-[0.1em] uppercase text-paper/40 border-b border-border-custom">{t('category')}</th>
                    <th className="text-left px-4 py-3 text-[0.7rem] font-medium tracking-[0.1em] uppercase text-paper/40 border-b border-border-custom">播放</th>
                    <th className="text-left px-4 py-3 text-[0.7rem] font-medium tracking-[0.1em] uppercase text-paper/40 border-b border-border-custom">点赞</th>
                    <th className="text-left px-4 py-3 text-[0.7rem] font-medium tracking-[0.1em] uppercase text-paper/40 border-b border-border-custom">状态</th>
                    <th className="text-left px-4 py-3 text-[0.7rem] font-medium tracking-[0.1em] uppercase text-paper/40 border-b border-border-custom">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {videos
                    .filter((v) => !searchQuery || v.titleZh.includes(searchQuery) || v.titleEn.includes(searchQuery))
                    .map((video) => (
                      <tr key={video.id} className="hover:bg-white/2">
                        <td className="px-4 py-3 border-b border-border-custom">
                          <div className="flex items-center gap-4">
                            <div className="w-20 h-[45px] rounded overflow-hidden bg-night shrink-0">
                              <img src={video.thumbnail} alt="" className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <p className="font-medium text-rice text-sm">{video.titleZh}</p>
                              <p className="text-[0.65rem] text-vermilion tracking-[0.1em] uppercase">{video.category.nameZh}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-paper/75 border-b border-border-custom">{video.category.nameZh}</td>
                        <td className="px-4 py-3 text-sm text-paper/75 border-b border-border-custom">{video.views.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm text-paper/75 border-b border-border-custom">{video.likes}</td>
                        <td className="px-4 py-3 border-b border-border-custom">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[0.65rem] tracking-wider ${
                            video.status === 'published'
                              ? 'bg-[rgba(72,187,120,0.12)] text-[#48BB78]'
                              : 'bg-gold/12 text-gold'
                          }`}>
                            {video.status === 'published' ? t('published') : t('draft')}
                          </span>
                        </td>
                        <td className="px-4 py-3 border-b border-border-custom">
                          <div className="flex gap-2">
                            <button
                              onClick={() => setEditVideo(video)}
                              className="w-[30px] h-[30px] flex items-center justify-center rounded bg-white/4 hover:bg-white/8 transition-colors"
                              aria-label={t('edit')}
                            >
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 opacity-50">
                                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleDelete(video.id)}
                              className="w-[30px] h-[30px] flex items-center justify-center rounded bg-white/4 hover:bg-white/8 group transition-colors"
                              aria-label={t('delete')}
                            >
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:text-vermilion">
                                <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Comments Tab placeholder */}
        {activeTab === 'comments' && (
          <div className="px-10 py-6">
            <p className="text-paper/50 text-sm">{t('commentManage')}</p>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {uploadOpen && (
        <div className="fixed inset-0 z-[200] bg-black/70 flex items-center justify-center" onClick={() => setUploadOpen(false)}>
          <div className="bg-surface border border-gold/15 rounded-xl p-10 w-[90%] max-w-[560px]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-lg font-bold text-rice">{t('uploadTitle')}</h3>
              <button onClick={() => setUploadOpen(false)} className="text-xs text-paper/40 hover:opacity-80">{t('close')}</button>
            </div>
            <div className="border-2 border-dashed border-gold/25 rounded-lg p-10 text-center cursor-pointer hover:border-gold hover:bg-gold-dim transition-all">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-10 h-10 mx-auto mb-4 text-gold/60">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              <p className="text-sm text-paper/50">{t('uploadZoneText')}</p>
              <p className="text-xs text-paper/30 mt-1">{t('uploadZoneHint')}</p>
            </div>
            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-paper/60 mb-1 tracking-wider">{t('videoTitle')}</label>
                <input type="text" placeholder={t('videoTitlePlaceholder')} className="w-full px-3.5 py-2.5 bg-white/4 border border-white/10 rounded text-rice font-body text-sm focus:outline-none focus:border-gold placeholder:text-paper/25" />
              </div>
              <div>
                <label className="block text-xs font-medium text-paper/60 mb-1 tracking-wider">{t('category')}</label>
                <select className="w-full px-3.5 py-2.5 bg-white/4 border border-white/10 rounded text-rice font-body text-sm focus:outline-none focus:border-gold">
                  <option>粤剧</option>
                  <option>醒狮</option>
                  <option>广绣</option>
                  <option>陶瓷</option>
                  <option>剪纸</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-paper/60 mb-1 tracking-wider">{t('description')}</label>
                <textarea placeholder={t('descriptionPlaceholder')} rows={3} className="w-full px-3.5 py-2.5 bg-white/4 border border-white/10 rounded text-rice font-body text-sm resize-vertical focus:outline-none focus:border-gold placeholder:text-paper/25" />
              </div>
            </div>
            <div className="flex gap-2 justify-end mt-6">
              <button onClick={() => setUploadOpen(false)} className="px-4 py-2 text-sm text-paper/70 border border-white/10 rounded hover:border-white/20 transition-colors">{t('cancel')}</button>
              <button className="px-4 py-2 bg-gold text-ink font-bold text-sm rounded hover:shadow-[0_4px_16px_rgba(201,169,110,0.3)] transition-shadow">{t('uploadAndPublish')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
