import { motion } from 'framer-motion';
import { CheckCircle2, Compass, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import SectionHeader from '../SectionHeader';

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 border-b border-slate-200 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Customer Focus, Clear Communication & Academic Foundation"
          description="Combining communication and relationship-building strengths with structured analytical and technical problem solving."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Bio & Verified Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="bento-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {PROFILE.aboutParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-6 grid gap-3 border-t border-slate-100 pt-6 sm:grid-cols-2">
              <div className="rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Degree &amp; Specialization
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900">
                  B.Tech, AI Specialization
                </div>
                <div className="mt-0.5 text-xs text-slate-600">
                  Sushila Devi Bansal College of Engineering, Indore
                </div>
              </div>

              <div className="rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Academic Standing
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900">
                  Expected Graduation: 2027 • CGPA: 7.33
                </div>
                <div className="mt-0.5 text-xs font-medium text-emerald-700">
                  No active backlogs
                </div>
              </div>
            </div>
          </motion.div>

          {/* Career Objective & Core Strengths */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="rounded-2xl border border-blue-200 bg-[#0a192f] p-6 text-white shadow-lg shadow-slate-900/10 sm:p-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-200">
                <Compass className="h-3.5 w-3.5 text-sky-300" />
                Career Objective
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                &ldquo;{PROFILE.careerObjective}&rdquo;
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="bento-card flex-1 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Sparkles className="h-4 w-4 text-blue-600" />
                <h3 className="font-display text-base">Key Strengths</h3>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PROFILE.strengths.map((strength) => (
                  <div
                    key={strength}
                    className="flex items-center gap-2 rounded-xl border border-blue-100 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                    <span>{strength}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
