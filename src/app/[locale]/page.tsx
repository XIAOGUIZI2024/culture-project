import { prisma } from '@/lib/prisma';
import Navigation from '@/components/layout/Navigation';
import HeroSection from '@/components/home/HeroSection';
import CategoriesSection from '@/components/home/CategoriesSection';
import FeaturedSection from '@/components/home/FeaturedSection';
import LatestSection from '@/components/home/LatestSection';
import AIEntrySection from '@/components/home/AIEntrySection';
import Footer from '@/components/layout/Footer';

export default async function HomePage() {
  // Fetch data
  const categories = await prisma.category.findMany({
    orderBy: { order: 'asc' },
    include: {
      _count: {
        select: { videos: { where: { status: 'published' } } },
      },
    },
  });

  const featuredVideos = await prisma.video.findMany({
    where: { status: 'published' },
    include: { category: true },
    orderBy: { views: 'desc' },
    take: 3,
  });

  const latestVideos = await prisma.video.findMany({
    where: { status: 'published' },
    include: { category: true },
    orderBy: { createdAt: 'desc' },
    take: 4,
  });

  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <hr className="gold-line" />
        <CategoriesSection categories={categories} />
        <hr className="gold-line" />
        <FeaturedSection videos={featuredVideos} />
        <hr className="gold-line" />
        <LatestSection videos={latestVideos} />
        <hr className="gold-line" />
        <AIEntrySection />
      </main>
      <Footer />
    </>
  );
}
