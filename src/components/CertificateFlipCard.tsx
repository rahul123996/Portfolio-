/*
From Uiverse.io by ahmedyasserdev - https://uiverse.io/ahmedyasserdev/cuddly-gecko-77
MIT License, Copyright (c) ahmedyasserdev (Ahmed Yasser)
*/

import { memo, useCallback, useState } from 'react';
import {
  Award,
  Calendar,
  ExternalLink,
  FileText,
  Hash,
  Image as ImageIcon,
  Maximize2,
  RotateCcw,
  RotateCw,
  ShieldCheck,
} from 'lucide-react';
import type { CertificateItem } from '../data/certificates';
import './CertificateFlipCard.css';

export interface CertificateFlipCardProps {
  certificate: CertificateItem;
  onOpenPreview: (certificate: CertificateItem) => void;
}

function CertificateFlipCard({
  certificate,
  onOpenPreview,
}: CertificateFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleToggleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const handleOpenFullPreview = useCallback(() => {
    onOpenPreview(certificate);
  }, [certificate, onOpenPreview]);

  return (
    <article
      className={`certificate-flip-card ${isFlipped ? 'is-flipped' : ''}`}
    >
      <div className="certificate-flip-wrapper">
        {/* Front Side: Certificate Details */}
        <div
          className="certificate-flip-face certificate-flip-front"
          aria-hidden={isFlipped}
        >
          <button
            type="button"
            onClick={handleToggleFlip}
            tabIndex={isFlipped ? -1 : 0}
            aria-expanded={isFlipped}
            aria-label={`Flip card to view ${certificate.title} certificate issued by ${certificate.issuer}`}
            className="certificate-flip-front-trigger"
          >
            <div className="certificate-flip-content">
              {/* Top Meta Badges */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
                    {certificate.fileType === 'pdf' ? (
                      <FileText className="h-3 w-3 shrink-0 text-blue-600" />
                    ) : (
                      <ImageIcon className="h-3 w-3 shrink-0 text-blue-600" />
                    )}
                    <span>{certificate.category}</span>
                  </span>

                  <div className="flex items-center gap-1.5">
                    {certificate.verificationUrl && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        <ShieldCheck className="h-3 w-3" />
                        Verified
                      </span>
                    )}
                    <span className="rounded-full border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                      {certificate.fileType}
                    </span>
                  </div>
                </div>

                {/* Title & Issuer */}
                <h3 className="mt-4 font-display text-base font-bold leading-snug text-slate-900 sm:text-[17px]">
                  {certificate.title}
                </h3>

                <p className="mt-2.5 flex items-start gap-2 text-xs font-semibold leading-relaxed text-blue-700">
                  <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                  <span>{certificate.issuer}</span>
                </p>

                {/* Issue Date & Credential ID */}
                <div className="mt-3 space-y-1.5">
                  {certificate.issueDate && (
                    <p className="flex items-start gap-2 text-xs text-slate-600">
                      <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>{certificate.issueDate}</span>
                    </p>
                  )}

                  {certificate.credentialId && (
                    <p className="flex items-start gap-2 font-mono-code text-[11px] leading-relaxed text-slate-500">
                      <Hash className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="break-all">ID: {certificate.credentialId}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Bottom Interaction Hint */}
              <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                  <RotateCw className="h-3.5 w-3.5 text-blue-600" />
                  Click to view certificate
                </span>
                <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-blue-700">
                  Flip 180°
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Back Side: Original Certificate Preview */}
        <div
          className="certificate-flip-face certificate-flip-back"
          aria-hidden={!isFlipped}
        >
          <div className="certificate-flip-content gap-2.5">
            {/* Back Header */}
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate font-display text-xs font-bold text-slate-900">
                  {certificate.title}
                </p>
                <p className="truncate text-[11px] text-slate-500">
                  {certificate.issuer}
                </p>
              </div>
              <button
                type="button"
                onClick={handleToggleFlip}
                tabIndex={isFlipped ? 0 : -1}
                aria-label={`Flip back to details for ${certificate.title}`}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 transition-colors hover:bg-blue-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <RotateCcw className="h-3 w-3" />
                Back
              </button>
            </div>

            {/* Original Certificate Preview (click to flip back) */}
            <button
              type="button"
              onClick={handleToggleFlip}
              tabIndex={isFlipped ? 0 : -1}
              aria-label={`Flip back to front side of ${certificate.title}`}
              className="certificate-flip-preview-trigger"
              title="Click to flip back to details"
            >
              {certificate.fileType === 'image' ? (
                <img
                  src={certificate.filePath}
                  alt={`${certificate.title} certificate`}
                  loading={isFlipped ? 'eager' : 'lazy'}
                  className="certificate-flip-image"
                />
              ) : isFlipped ? (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center p-4 text-center"
                  >
                    {certificate.thumbnailImage ? (
                      <img
                        src={certificate.thumbnailImage}
                        alt=""
                        className="certificate-flip-image opacity-40"
                      />
                    ) : (
                      <>
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
                          <FileText className="h-5 w-5" />
                        </div>
                        <span className="mt-2.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                          PDF Certificate
                        </span>
                        <span className="mt-1 line-clamp-2 max-w-[220px] text-xs text-slate-500">
                          Use &ldquo;Open Full Preview&rdquo; below for full view
                        </span>
                      </>
                    )}
                  </div>
                  <iframe
                    src={`${certificate.filePath}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                    title={`${certificate.title} PDF preview`}
                    loading="lazy"
                    tabIndex={-1}
                    className="certificate-flip-pdf-frame relative z-10"
                  />
                </>
              ) : null}
            </button>

            {/* Back Footer Actions */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleOpenFullPreview}
                tabIndex={isFlipped ? 0 : -1}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Open Full Preview
              </button>

              {certificate.verificationUrl && (
                <a
                  href={certificate.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isFlipped ? 0 : -1}
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  title="Verify credential externally"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Verify
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default memo(CertificateFlipCard);
