'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import MachineCatalog from '@/components/MachineCatalog';
import SpecsMatrix from '@/components/SpecsMatrix';
import SizingEstimator from '@/components/SizingEstimator';
import ApplicationsWorkshop from '@/components/ApplicationsWorkshop';
import QuoteContactSection from '@/components/QuoteContactSection';
import Footer from '@/components/Footer';
import { type TransferredSizing } from '@/lib/machines';

export default function HomePage() {
  const [selectedModelId, setSelectedModelId] = useState<string>('1000-1500');
  const [notes, setNotes] = useState<string>('');
  const [transferredSizing, setTransferredSizing] = useState<TransferredSizing | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const scrollToQuote = () => {
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectModelForQuote = (modelId: string) => {
    setSelectedModelId(modelId);
    setSubmittedRef(null);
    scrollToQuote();
  };

  const handleTransferSizing = (sizing: TransferredSizing) => {
    setTransferredSizing(sizing);
    setSelectedModelId(sizing.recommendedModelId);
    setNotes(
      `Target Ring: OD ${sizing.outerDiameterMm} mm × ID ${sizing.innerDiameterMm} mm × Width ${sizing.rollingWidthMm} mm (Wall ${sizing.wallThicknessMm} mm) | Material: ${sizing.materialLabel} | Est. Finished Weight: ${sizing.finishedWeightKg} kg (Blank: ${sizing.blankMassKg} kg)`
    );
    setSubmittedRef(null);
    scrollToQuote();
  };

  return (
    <div className="min-h-screen bg-[#060b14] text-slate-100">
      <Navbar onRequestQuote={scrollToQuote} />
      <main>
        <HeroSection onRequestQuote={scrollToQuote} />
        <MachineCatalog onSelectModelForQuote={handleSelectModelForQuote} />
        <SpecsMatrix onSelectModelForQuote={handleSelectModelForQuote} />
        <SizingEstimator onTransferToQuote={handleTransferSizing} />
        <ApplicationsWorkshop />
        <QuoteContactSection
          selectedModelId={selectedModelId}
          onModelChange={setSelectedModelId}
          notes={notes}
          onNotesChange={setNotes}
          transferredSizing={transferredSizing}
          onClearTransferredSizing={() => setTransferredSizing(null)}
          submittedRef={submittedRef}
          onSubmittedRefChange={setSubmittedRef}
        />
      </main>
      <Footer />
    </div>
  );
}
