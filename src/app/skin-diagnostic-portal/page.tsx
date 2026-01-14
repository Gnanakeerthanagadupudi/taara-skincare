import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import Icon from '@/components/ui/AppIcon';
import DiagnosticInteractive from './components/DiagnosticInteractive';

export const metadata: Metadata = {
  title: 'Skin Diagnostic Portal - TAARA Skincare Intelligence',
  description: 'Complete your comprehensive skin assessment with AI-powered analysis. Capture photos, answer questions, and receive personalized skincare recommendations based on scientific data.',
};

export default function SkinDiagnosticPortalPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full mb-4">
              <Icon name="SparklesIcon" size={16} className="text-accent" />
              <span className="text-sm font-body font-medium text-accent">AI-Powered Analysis</span>
            </div>
            
            <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-4">
              Your Personalized Skin Journey Starts Here
            </h1>
            
            <p className="text-lg md:text-xl font-body text-muted-foreground max-w-3xl mx-auto">
              Complete our comprehensive diagnostic process to receive science-backed insights about your unique skin. Our AI analyzes your photos and answers to create a personalized profile.
            </p>
          </div>

          <DiagnosticInteractive />

          <div className="mt-16 bg-card rounded-lg p-8 shadow-soft">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-headline text-2xl font-semibold text-foreground text-center mb-8">
                What Happens Next?
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="ChartBarIcon" size={32} className="text-primary" />
                  </div>
                  <h3 className="font-body text-lg font-semibold text-foreground mb-2">
                    Detailed Analysis
                  </h3>
                  <p className="text-sm font-body text-muted-foreground">
                    Our AI processes your photos to identify skin type, concerns, and unique characteristics
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-accent/10 rounded-full flex items-center justify-center">
                    <Icon name="BeakerIcon" size={32} className="text-accent" />
                  </div>
                  <h3 className="font-body text-lg font-semibold text-foreground mb-2">
                    Personalized Profile
                  </h3>
                  <p className="text-sm font-body text-muted-foreground">
                    Receive a comprehensive skin profile with science-backed insights and recommendations
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-success/10 rounded-full flex items-center justify-center">
                    <Icon name="SparklesIcon" size={32} className="text-success" />
                  </div>
                  <h3 className="font-body text-lg font-semibold text-foreground mb-2">
                    Smart Recommendations
                  </h3>
                  <p className="text-sm font-body text-muted-foreground">
                    Get product suggestions, routine guidance, and nutrition tips tailored to your skin
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-accent/5 rounded-lg p-6 border border-accent/20">
            <div className="flex items-start gap-4">
              <Icon name="ShieldCheckIcon" size={24} className="text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-body text-lg font-semibold text-accent mb-2">
                  Your Privacy is Protected
                </h3>
                <p className="text-sm font-body text-foreground leading-relaxed">
                  All photos and personal information are encrypted and stored securely. We comply with HIPAA standards and never share your data without explicit permission. Your skin analysis is completely private and confidential.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm font-body text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} TAARA Skincare Intelligence. All rights reserved.</p>
            <p className="mt-2">Science-driven skincare recommendations for your unique skin journey.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}