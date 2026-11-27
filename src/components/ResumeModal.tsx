import { useEffect, useRef } from 'react';
import { Printer, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SUPPORTING_TECHNICAL_SKILLS, SKILL_CATEGORIES } from '../data/skills';
import { PROJECTS } from '../data/projects';
import { EXPERIENCES, JOB_SIMULATIONS } from '../data/experience';
import { ACHIEVEMENTS, EDUCATION } from '../data/education';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#0a192f] px-6 py-4 text-white no-print">
          <div>
            <h2 id="resume-modal-title" className="font-display text-lg font-bold text-white">
              Resume Preview — {PROFILE.name}
            </h2>
            <p className="text-xs text-blue-200">
              Use &ldquo;Save as PDF / Print&rdquo; to export a clean PDF copy.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Printer className="h-4 w-4" />
              Save as PDF / Print
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 bg-slate-800/80 p-1.5 text-slate-200 hover:bg-slate-700 hover:text-white"
              aria-label="Close resume preview"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Printable Sheet */}
        <div className="flex-1 overflow-auto bg-slate-100 p-4 sm:p-8">
          <div
            id="printable-resume"
            className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-8 text-slate-900 shadow-lg"
          >
            <header className="border-b-2 border-[#0a192f] pb-4">
              <h1 className="text-2xl font-bold tracking-tight text-[#0a192f]">
                {PROFILE.name}
              </h1>
              <p className="text-sm font-semibold text-blue-700">
                {PROFILE.role} — {PROFILE.headline}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {PROFILE.location} | LinkedIn: linkedin.com/in/rahul-prajapati-aiml | GitHub:
                github.com/rahul123996
              </p>
            </header>

            <section className="mt-4">
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-blue-800">
                Career Objective
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                {PROFILE.careerObjective}
              </p>
            </section>

            <section className="mt-4">
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-blue-800">
                Core Skills &amp; Strengths
              </h2>
              <div className="mt-2 space-y-1 text-xs text-slate-700">
                {SKILL_CATEGORIES.map((cat) => (
                  <div key={cat.id}>
                    <span className="font-semibold text-slate-900">{cat.title}: </span>
                    <span>{cat.skills.join(', ')}</span>
                  </div>
                ))}
                <div>
                  <span className="font-semibold text-slate-900">Key Strengths: </span>
                  <span>{PROFILE.strengths.join(', ')}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-900">Supporting Technical Familiarity: </span>
                  <span>{SUPPORTING_TECHNICAL_SKILLS.join(', ')}</span>
                </div>
              </div>
            </section>

            <section className="mt-4">
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-blue-800">
                Internship &amp; Professional Learning
              </h2>
              <div className="mt-2 space-y-2">
                {[...EXPERIENCES, ...JOB_SIMULATIONS].map((exp) => (
                  <div key={exp.id}>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xs font-bold text-slate-900">
                        {exp.role} — {exp.organization}
                      </h3>
                      <span className="shrink-0 text-[11px] text-slate-500">{exp.duration}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-600">{exp.summary}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-4">
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-blue-800">
                Projects (Business &amp; User Value)
              </h2>
              <div className="mt-2 space-y-2.5">
                {PROJECTS.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xs font-bold text-slate-900">{proj.title}</h3>
                      <span className="shrink-0 text-[11px] text-slate-500">{proj.category}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-700">{proj.solution}</p>
                    <p className="mt-0.5 text-[11px] text-slate-600">
                      <span className="font-semibold">Practical Value:</span> {proj.practicalValue}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-4">
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-blue-800">
                Education
              </h2>
              <div className="mt-2 space-y-1.5 text-xs">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="flex items-baseline justify-between gap-2">
                    <div>
                      <span className="font-semibold text-slate-900">{edu.degree}</span>
                      <span className="text-slate-600"> — {edu.institution}</span>
                    </div>
                    <span className="shrink-0 text-slate-600">
                      {edu.score} ({edu.period})
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-4">
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-blue-800">
                Achievements
              </h2>
              {ACHIEVEMENTS.map((a) => (
                <div key={a.title} className="mt-2 text-xs text-slate-700">
                  <div className="font-semibold text-slate-900">
                    {a.title} ({a.organizer})
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5">
                    {a.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
