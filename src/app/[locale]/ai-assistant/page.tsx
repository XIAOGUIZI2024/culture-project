import Navigation from '@/components/layout/Navigation';
import AIAssistantPage from '@/components/ai/AIAssistantPage';
import Footer from '@/components/layout/Footer';

export default function AIAssistantRoute() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <AIAssistantPage />
      <Footer />
    </div>
  );
}