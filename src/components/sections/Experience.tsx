import { motion } from 'framer-motion';
import { BookOpen, Briefcase, Calendar, CheckCircle2, Compass } from 'lucide-react';
import { EXPERIENCES, JOB_SIMULATIONS } from '../../data/experience';
import SectionHeader from '../SectionHeader';

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 border-b border-slate-200 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience & Learning"
          title="Technical Exposure & Corporate Job Simulations"
          description="Technical internship, ongoing development training, and corporate data analytics job simulations presented honestly as professional exposure."
        />

        {/* Internship & Additional Learning */}
        <div className="grid gap-6 md:grid-cols-2">
          {EXPERIENCES.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="bento-card rounded-2xl p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  <Briefcase className="h-3.5 w-3.5" />
                  {item.type}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                    item.status === 'Ongoing'
                      ? 'border-sky-200 bg-sky-50 text-sky-700'
                      : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                {item.role}
              </h3>
              <p className="mt-0.5 text-sm font-semibold text-blue-700">{item.organization}</p>

              <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar className="h-3.5 w-3.5" />
                <span>{item.duration}</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.summary}</p>

              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                {item.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Separate Professional Learning Section: Forage Job Simulations */}
        <div id="professional-learning" className="mt-14 border-t border-slate-200 pt-12">
          <div className="mb-8 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono-code text-xs font-semibold tracking-wider text-blue-700 uppercase">
              <Compass className="h-3.5 w-3.5" />
              Professional Learning
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Industry Job Simulations (Forage)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Virtual corporate simulations building business reporting, analytical thinking, and structured decision communication.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {JOB_SIMULATIONS.map((sim, idx) => (
              <motion.div
                key={sim.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="bento-card rounded-2xl bg-[#f9fbff] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-semibold text-blue-700">
                    <BookOpen className="h-3.5 w-3.5" />
                    {sim.type}
                  </span>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                    {sim.status}
                  </span>
                </div>

                <h4 className="mt-4 font-display text-lg font-bold text-slate-900">
                  {sim.role}
                </h4>
                <p className="text-sm font-semibold text-blue-700">{sim.organization}</p>

                <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{sim.duration}</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">{sim.summary}</p>

                <ul className="mt-4 space-y-2 border-t border-blue-100 pt-4">
                  {sim.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      <span>{detail}</span>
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
