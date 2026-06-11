import type { Metadata } from 'next';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: '岭南遗韵 — 非遗文化视频',
  description: '展示岭南非遗文化的视频分享网站，让更多人了解岭南的非物质文化遗产',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh" className="antialiased">
      <body className="min-h-screen flex flex-col font-body bg-ink text-rice">
        {children}
      </body>
    </html>
  );
}
