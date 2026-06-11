import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Navigation from '@/components/layout/Navigation';
import VideoInfo from '@/components/video/VideoInfo';
import CommentsSection from '@/components/video/CommentsSection';
import VideoCard from '@/components/ui/VideoCard';
import Footer from '@/components/layout/Footer';

interface VideoDetailPageProps {
  params: Promise<{ id: string; locale: string }>;
}

export default async function VideoDetailPage({ params }: VideoDetailPageProps) {
  const { id } = await params;

  const video = await prisma.video.findUnique({
    where: { id },
    include: {
      category: true,
      comments: {
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  if (!video) {
    notFound();
  }

  // Get related videos (same category, excluding current)
  const relatedVideos = await prisma.video.findMany({
    where: {
      categoryId: video.categoryId,
      status: 'published',
      id: { not: id },
    },
    include: { category: true },
    take: 3,
    orderBy: { views: 'desc' },
  });

  return (
    <>
      <Navigation />
      <main>
        {/* Video Player */}
        <section className="pt-20 bg-[#0D0D1A]">
          <div className="container mx-auto max-w-[960px] px-8">
            <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
              <video
                className="w-full h-full object-cover"
                controls
                poster={video.thumbnail}
                preload="metadata"
              >
                <source src={video.videoUrl} type="video/mp4" />
              </video>
            </div>
          </div>
        </section>

        {/* Video Info */}
        <VideoInfo video={video} />

        <hr className="gold-line" />

        {/* Comments */}
        <CommentsSection videoId={video.id} initialComments={video.comments} />

        {/* Related Videos */}
        {relatedVideos.length > 0 && (
          <>
            <hr className="gold-line" />
            <section className="max-w-[960px] mx-auto px-8 py-16">
              <h2 className="font-display text-xl font-bold text-rice mb-8">相关视频</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedVideos.map((v) => (
                  <VideoCard key={v.id} {...v} compact />
                ))}
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
