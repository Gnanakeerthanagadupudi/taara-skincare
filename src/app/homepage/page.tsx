import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HomepageInteractive from './components/HomepageInteractive';

export const metadata: Metadata = {
  title: 'TAARA - Skincare Intelligence Platform | Science-Backed Skin Analysis',
  description: 'Transform your skincare journey with TAARA\'s AI-powered diagnostic platform. Get personalized recommendations backed by dermatologists and clinical research. Start your free skin analysis today.',
};

export default function Homepage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <HomepageInteractive />
      </div>
    </main>
  );
}