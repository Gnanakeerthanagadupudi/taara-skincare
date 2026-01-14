import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ResultsGalleryInteractive from './components/ResultsGalleryInteractive';

export const metadata: Metadata = {
  title: 'Results Gallery - TAARA Skincare Intelligence',
  description: 'Explore authentic transformation journeys and success stories from our community. View before/after results, detailed timelines, and personalized skincare journeys that demonstrate the effectiveness of science-backed, data-driven skincare recommendations.',
};

export default function ResultsGalleryPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ResultsGalleryInteractive />
        </div>
      </main>
    </>
  );
}