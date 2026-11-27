import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES,
  type CertificateCategory,
  type CertificateItem,
} from '../../data/certificates';
import CertificateFlipCard from '../CertificateFlipCard';
import SectionHeader from '../SectionHeader';

export default function CertificationsGallery() {
  const [activeCategory, setActiveCategory] = useState<CertificateCategory>('All');
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const closeModalRef = useRef<HTMLButtonElement>(null);

  const handleOpenPreview = useCallback((cert: CertificateItem) => {
    setSelectedCert(cert);
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: CERTIFICATES.length };
    for (const c of CERTIFICATES) {
      map[c.category] = (map[c.category] || 0) + 1;
    }
    return map;
  }, []);

  useEffect(() => {
    if (!selectedCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeModalRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  return (
    <section id="certifications" className="scroll-mt-16 border-b border-slate-200 bg-[#f4f8ff] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Certifications Gallery"
          title="Verified Credentials & Continuous Learning"
          description={`${CERTIFICATES.length} verified certificates organized by domain. Click any card to flip and preview the certificate, or open the full view.`}
        />

        {/* Category Filter Tabs */}
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Certificate categories"
        >
          {CERTIFICATE_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isActive ? 'bg-blue-700 text-blue-100' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {counts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Certificate Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
              className="min-w-0"
            >
              <CertificateFlipCard
                certificate={cert}
                onOpenPreview={handleOpenPreview}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-[#0a192f] px-5 py-4 text-white">
              <div>
                <h3 id="cert-modal-title" className="font-display text-lg font-bold text-white">
                  {selectedCert.title}
                </h3>
                <p className="mt-0.5 text-xs text-blue-200">
                  {selectedCert.issuer}
                  {selectedCert.issueDate ? ` • ${selectedCert.issueDate}` : ''}
                  {selectedCert.credentialId ? ` • ID: ${selectedCert.credentialId}` : ''}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={selectedCert.filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-600 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-100 hover:border-blue-400"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open File
                </a>
                <button
                  ref={closeModalRef}
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="rounded-lg border border-slate-600 bg-slate-800/80 p-1.5 text-slate-200 hover:bg-slate-700 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  aria-label="Close certificate preview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-auto bg-slate-100 p-4">
              {selectedCert.fileType === 'image' ? (
                <img
                  src={selectedCert.filePath}
                  alt={selectedCert.title}
                  className="mx-auto max-h-[72vh] rounded-lg object-contain shadow-sm"
                />
              ) : (
                <iframe
                  src={`${selectedCert.filePath}#view=FitH`}
                  title={selectedCert.title}
                  className="h-[72vh] w-full rounded-lg border border-slate-200 bg-white"
                />
              )}
            </div>

            {selectedCert.verificationUrl && (
              <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-3 text-xs">
                <span className="text-slate-600">Verified external credential link available</span>
                <a
                  href={selectedCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:underline"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Verify on Issuer Portal
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
