import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ProductIntelligenceInteractive from './components/ProductIntelligenceInteractive';

export const metadata: Metadata = {
  title: 'Product Intelligence - TAARA Skincare Intelligence',
  description: 'Discover science-backed skincare recommendations with our AI-powered product intelligence engine. Compare products, analyze ingredients, and find solutions tailored to your unique skin profile.',
};

export default function ProductIntelligencePage() {
  return (
    <>
      <Header />
      <ProductIntelligenceInteractive />
    </>
  );
}