import { useState } from 'react';
import { Header } from './Header';
import { Hero } from './Hero';
import { OverviewStrip } from './OverviewStrip';
import { TeamSection } from './TeamSection';
import { PracticeAreas } from './PracticeAreas';
import { TestimonialsCarousel } from './TestimonialsCarousel';
import { EditorialQuote } from './EditorialQuote';
import { ConversionCtaBanner } from './ConversionCtaBanner';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';
import { MobileActionBar } from './MobileActionBar';

interface LandingPageProps {
  onNavigateAdmin: () => void;
}

export function LandingPage({ onNavigateAdmin }: LandingPageProps) {
  const [selectedPracticeArea, setSelectedPracticeArea] = useState('');

  const handleSelectPracticeArea = (title: string) => {
    setSelectedPracticeArea(title);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-surface text-slate-900">
      <Header onNavigateAdmin={onNavigateAdmin} />
      <main>
        <Hero />
        <OverviewStrip />
        <TeamSection />
        <PracticeAreas onSelectPracticeArea={handleSelectPracticeArea} />
        <TestimonialsCarousel />
        <EditorialQuote />
        <ConversionCtaBanner />
        <ContactSection
          selectedPracticeArea={selectedPracticeArea}
          onPracticeAreaChange={setSelectedPracticeArea}
        />
      </main>
      <Footer onNavigateAdmin={onNavigateAdmin} />
      <MobileActionBar />
    </div>
  );
}
