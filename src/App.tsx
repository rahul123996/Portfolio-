import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import EducationAchievements from './components/sections/EducationAchievements';
import CertificationsGallery from './components/sections/CertificationsGallery';
import ContactResume from './components/sections/ContactResume';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import LiquidLoader from './components/LiquidLoader';

const MIN_LOADER_MS = 500;
const MAX_LOADER_TIMEOUT_MS = 4500;
const FONT_WAIT_CAP_MS = 1500;
const FADE_OUT_MS = 450;

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [assetsReady, setAssetsReady] = useState(false);
  const [hero3dReady, setHero3dReady] = useState(false);
  const [minDelayElapsed, setMinDelayElapsed] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [loaderMounted, setLoaderMounted] = useState(true);

  const isExiting = (assetsReady && hero3dReady && minDelayElapsed) || timedOut;

  const handleHero3dReady = useCallback(() => {
    setHero3dReady(true);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const minTimer = window.setTimeout(
      () => {
        if (!cancelled) setMinDelayElapsed(true);
      },
      prefersReducedMotion ? 50 : MIN_LOADER_MS
    );

    const maxTimer = window.setTimeout(() => {
      if (!cancelled) setTimedOut(true);
    }, MAX_LOADER_TIMEOUT_MS);

    const markAssetsReady = async () => {
      try {
        if (document.fonts?.ready) {
          await Promise.race([
            document.fonts.ready,
            new Promise<void>((resolve) => window.setTimeout(resolve, FONT_WAIT_CAP_MS)),
          ]);
        }
      } catch {
        // Ignore font loading errors so non-critical assets never block entry
      }
      if (!cancelled) setAssetsReady(true);
    };

    const onWindowLoad = () => {
      void markAssetsReady();
    };

    if (document.readyState === 'complete') {
      void markAssetsReady();
    } else {
      window.addEventListener('load', onWindowLoad, { once: true });
    }

    return () => {
      cancelled = true;
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.removeEventListener('load', onWindowLoad);
    };
  }, []);

  useEffect(() => {
    if (!isExiting || !loaderMounted) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const unmountTimer = window.setTimeout(
      () => {
        setLoaderMounted(false);
      },
      prefersReducedMotion ? 20 : FADE_OUT_MS
    );

    return () => window.clearTimeout(unmountTimer);
  }, [isExiting, loaderMounted]);

  return (
    <>
      {loaderMounted && <LiquidLoader isExiting={isExiting} />}
      <div
        className="min-h-screen bg-slate-50 text-slate-900"
        aria-hidden={loaderMounted && !isExiting ? true : undefined}
      >
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <main className="no-print">
          <Hero
            onOpenResume={() => setResumeOpen(true)}
            onHero3dReady={handleHero3dReady}
          />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <EducationAchievements />
          <CertificationsGallery />
          <ContactResume onOpenResume={() => setResumeOpen(true)} />
        </main>
        <Footer />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </>
  );
}
