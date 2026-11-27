import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, Globe, LineChart, Target } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import SectionHeader from '../SectionHeader';

const PROJECT_ICONS: Record<string, typeof Briefcase> = {
  homelyhub: Briefcase,
  'ai-resume-analyzer': Target,
  'student-performance-analysis': LineChart,
};

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 border-b border-slate-200 bg-[#f4f8ff] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Projects"
          title="Customer Problems, Solutions & Practical Value"
          description="Projects examined from a user and business perspective—focusing on the customer problem addressed, solution delivered, and practical value created."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const Icon = PROJECT_ICONS[project.id] ?? Briefcase;
            const isFlagship = idx === 0;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`bento-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 ${
                  isFlagship ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      <Icon className="h-3.5 w-3.5" />
                      <span>{project.category}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {project.highlight && (
                        <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                          {project.highlight}
                        </span>
                      )}
                      {project.deployment && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                          <Globe className="h-3 w-3" />
                          Live on {project.deployment}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                    {project.title}
                  </h3>

                  {/* Customer Problem / Solution / Practical Value */}
                  <div
                    className={`mt-5 grid gap-3 ${
                      isFlagship ? 'md:grid-cols-3' : 'grid-cols-1'
                    }`}
                  >
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Customer Problem
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                        {project.customerProblem}
                      </p>
                    </div>

                    <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-800">
                        Solution
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                        {project.solution}
                      </p>
                    </div>

                    <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                        Practical Value
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                        {project.practicalValue}
                      </p>
                    </div>
                  </div>

                  {/* Key Capabilities */}
                  <div className="mt-5">
                    <h4 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Key Outcomes &amp; Capabilities
                    </h4>
                    <ul
                      className={`mt-3 grid gap-2.5 ${
                        isFlagship ? 'sm:grid-cols-2' : 'grid-cols-1'
                      }`}
                    >
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Secondary Technical Details */}
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-medium text-slate-400">
                      Supporting Tech (Secondary):
                    </span>
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono-code text-[11px] text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
