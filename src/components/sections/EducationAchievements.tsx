import { motion } from 'framer-motion';
import { Award, CheckCircle2, GraduationCap } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION } from '../../data/education';
import SectionHeader from '../SectionHeader';

export default function EducationAchievements() {
  return (
    <section id="education" className="scroll-mt-16 border-b border-slate-200 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education & Achievements"
          title="Academic Foundation & Leadership Recognition"
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Education Column */}
          <div className="space-y-4 lg:col-span-7">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="bento-card rounded-2xl p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 rounded-xl border border-blue-200 bg-blue-50 p-2 text-blue-600">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900 sm:text-lg">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-sm text-slate-600">{edu.institution}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                    {edu.period}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
                    {edu.score}
                  </span>
                  {edu.note && (
                    <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      {edu.note}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Achievements Column */}
          <div className="lg:col-span-5">
            {ACHIEVEMENTS.map((ach) => (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45 }}
                className="bento-card h-full rounded-2xl border-blue-200 bg-[#f9fbff] p-6 sm:p-7"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  <Award className="h-3.5 w-3.5" />
                  <span>State-Level Selection</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                  {ach.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-blue-700">{ach.organizer}</p>

                <ul className="mt-5 space-y-3 border-t border-blue-100 pt-5">
                  {ach.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
