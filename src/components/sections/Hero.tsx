import { useCallback, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Download, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../SocialIcons';
import { PROFILE } from '../../data/profile';

interface HeroProps {
  onOpenResume: () => void;
  onHero3dReady?: () => void;
}

export default function Hero({ onOpenResume, onHero3dReady }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const photoRef = useRef<HTMLImageElement>(null);
  const readyNotifiedRef = useRef(false);

  const notifyHeroReady = useCallback(() => {
    if (readyNotifiedRef.current) return;
    readyNotifiedRef.current = true;
    onHero3dReady?.();
  }, [onHero3dReady]);

  useEffect(() => {
    if (photoRef.current?.complete) {
      notifyHeroReady();
    }
  }, [notifyHeroReady]);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800 bg-[#0a192f] bg-gradient-to-br from-[#071122] via-[#0a192f] to-[#0f2747] py-14 text-white sm:py-20 lg:py-24"
    >
      {/* Subtle corporate grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-corporate-grid"
        aria-hidden="true"
      />
      {/* Subtle corporate light-blue radial ambiance */}
      <div
        className="pointer-events-none absolute -top-28 right-1/4 h-96 w-96 rounded-full bg-blue-500/15 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-sky-400/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Identity Column */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.5 }}
          className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-blue-400/35 bg-blue-500/15 px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-200 lg:justify-start">
            <Briefcase className="h-3.5 w-3.5 text-sky-300" />
            <span>{PROFILE.role}</span>
            <span className="text-blue-300/60">•</span>
            <span className="inline-flex items-center gap-1 text-slate-200">
              <MapPin className="h-3 w-3 text-blue-300" />
              Indore, India
            </span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {PROFILE.name}
          </h1>

          <p className="mt-4 font-display text-base font-medium tracking-wide text-sky-200 sm:text-lg">
            {PROFILE.headline}
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0">
            {PROFILE.summary}
          </p>

          {/* Two Primary CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/40 transition-all hover:-translate-y-0.5 hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-blue-300/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            >
              <Mail className="h-4 w-4 text-sky-300" />
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center justify-center gap-4 lg:justify-start">
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <LinkedinIcon className="h-4 w-4 text-sky-300" />
              LinkedIn
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <GithubIcon className="h-4 w-4 text-slate-200" />
              GitHub
            </a>
          </div>
        </motion.div>

        {/* Right Profile Photograph Column */}
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.97, y: 10 }
          }
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.55,
            delay: prefersReducedMotion ? 0 : 0.08,
          }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[260px] sm:max-w-[310px] lg:max-w-[370px] xl:max-w-[400px]">
            {/* Subtle Executive Halo */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-blue-500/20 blur-2xl"
              aria-hidden="true"
            />

            {/* Corporate Framed Portrait */}
            <div className="relative overflow-hidden rounded-3xl border border-blue-300/35 bg-[#0c1e3a] p-2.5 shadow-2xl shadow-slate-950/60 sm:p-3">
              <div className="aspect-[745/1024] w-full overflow-hidden rounded-2xl border border-white/15 bg-slate-800">
                <img
                  ref={photoRef}
                  src="/rahul-photo.jpg"
                  alt="Rahul Prajapati — Aspiring Business Development Associate"
                  fetchPriority="high"
                  onLoad={notifyHeroReady}
                  onError={notifyHeroReady}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#081529] px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="truncate font-display text-xs font-semibold text-white">
                    {PROFILE.name}
                  </p>
                  <p className="truncate text-[11px] text-blue-200">
                    Business Development
                  </p>
                </div>
                <span className="shrink-0 rounded-md border border-blue-400/35 bg-blue-500/20 px-2 py-0.5 text-[10px] font-semibold text-blue-100">
                  B.Tech 2027
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
