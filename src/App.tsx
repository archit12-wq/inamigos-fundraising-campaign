import { useEffect, useMemo, useState } from 'react';
import { CauseKey, DonationRecord, INITIAL_DONATIONS, OfficialPoster } from './data/campaign';
import {
  formatCertificateId,
  loadDonations,
  saveDonations,
  summarizeLedger,
} from './utils/fundraising';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CausesImpactSection } from './components/CausesImpactSection';
import { DonationSection } from './components/DonationSection';
import { PostersOutreachSection } from './components/PostersOutreachSection';
import { CertificateLedgerSection } from './components/CertificateLedgerSection';
import { PosterLightbox } from './components/PosterLightbox';
import { Footer } from './components/Footer';

export default function App() {
  const [donations, setDonations] = useState<DonationRecord[]>(() => loadDonations());
  const [selectedCause, setSelectedCause] = useState<CauseKey>('animals');
  const [selectedAmount, setSelectedAmount] = useState<number>(250);
  const [activeCertificateId, setActiveCertificateId] = useState<string>(
    () => loadDonations()[0]?.id ?? INITIAL_DONATIONS[0].id
  );
  const [lightboxPoster, setLightboxPoster] = useState<OfficialPoster | null>(null);

  useEffect(() => {
    saveDonations(donations);
  }, [donations]);

  const summary = useMemo(() => summarizeLedger(donations), [donations]);

  const activeCertificate = useMemo<DonationRecord>(() => {
    const found = donations.find((d) => d.id === activeCertificateId);
    if (found) return found;
    if (donations[0]) return donations[0];
    return {
      id: 'preview-placeholder',
      certificateId: 'IAF-2026-0001',
      donorName: 'Valued Supporter',
      amount: selectedAmount,
      cause: selectedCause,
      utr: '',
      note: '',
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      hasScreenshot: true,
    };
  }, [donations, activeCertificateId, selectedAmount, selectedCause]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmitDonation = (payload: {
    donorName: string;
    amount: number;
    cause: CauseKey;
    utr: string;
    note: string;
    screenshotPreview?: string;
    hasScreenshot: boolean;
  }): DonationRecord => {
    const now = new Date();
    const nextSequence = 1041 + donations.length;
    const newRecord: DonationRecord = {
      id: `don-${now.getTime()}`,
      certificateId: formatCertificateId(now, nextSequence),
      donorName: payload.donorName,
      amount: payload.amount,
      cause: payload.cause,
      utr: payload.utr,
      note: payload.note,
      status: payload.hasScreenshot ? 'confirmed' : 'pending_screenshot',
      createdAt: now.toISOString(),
      hasScreenshot: payload.hasScreenshot,
      screenshotPreview: payload.screenshotPreview,
    };

    setDonations((prev) => [newRecord, ...prev]);
    setActiveCertificateId(newRecord.id);
    return newRecord;
  };

  const handleToggleStatus = (id: string) => {
    setDonations((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === 'confirmed' ? 'pending_screenshot' : 'confirmed',
            }
          : item
      )
    );
  };

  const handleDeleteDonation = (id: string) => {
    setDonations((prev) => prev.filter((item) => item.id !== id));
  };

  const handleViewCertificate = (record: DonationRecord) => {
    setActiveCertificateId(record.id);
    scrollToSection('certificate');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#1C1917]">
      <Navbar onDonateClick={() => scrollToSection('donate')} />

      <main className="flex-1">
        <HeroSection
          summary={summary}
          onDonateNow={() => scrollToSection('donate')}
          onInspectPoster={(poster) => setLightboxPoster(poster)}
        />

        <CausesImpactSection
          selectedCause={selectedCause}
          selectedAmount={selectedAmount}
          onSelectCause={setSelectedCause}
          onSelectAmount={setSelectedAmount}
          onProceedToDonate={() => scrollToSection('donate')}
        />

        <DonationSection
          selectedCause={selectedCause}
          selectedAmount={selectedAmount}
          onSelectCause={setSelectedCause}
          onSelectAmount={setSelectedAmount}
          onSubmitDonation={handleSubmitDonation}
          onViewCertificate={handleViewCertificate}
        />

        <PostersOutreachSection onInspectPoster={(poster) => setLightboxPoster(poster)} />

        <CertificateLedgerSection
          donations={donations}
          activeCertificate={activeCertificate}
          onSelectCertificate={(rec) => setActiveCertificateId(rec.id)}
          onToggleStatus={handleToggleStatus}
          onDeleteDonation={handleDeleteDonation}
        />
      </main>

      <Footer />

      <PosterLightbox poster={lightboxPoster} onClose={() => setLightboxPoster(null)} />
    </div>
  );
}
