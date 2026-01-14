import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import FooterSection from './components/FooterSection';
import ProfessionalPortalInteractive from './components/ProfessionalPortalInteractive';

export const metadata: Metadata = {
  title: 'Professional Portal - TAARA Skincare Intelligence',
  description: 'Join leading dermatologists using TAARA\'s AI-powered diagnostic platform. Clinical-grade tools, HIPAA compliance, and seamless EMR integration for superior patient care.',
};

export default function ProfessionalPortalPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <ProfessionalPortalInteractive />
        <FooterSection />
      </main>
    </div>
  );
}