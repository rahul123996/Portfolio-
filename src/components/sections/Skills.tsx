import { motion } from 'framer-motion';
import {
  Briefcase,
  Clock,
  Cpu,
  Ear,
  FileSpreadsheet,
  Handshake,
  HeartHandshake,
  Lightbulb,
  MessageSquare,
  Presentation,
  RefreshCw,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { CORE_SKILLS, SUPPORTING_TECHNICAL_SKILLS } from '../../data/skills';
import SectionHeader from '../SectionHeader';

const SKILL_ICONS: Record<string, LucideIcon> = {
  'verbal-communication': MessageSquare,
  'active-listening': Ear,
  'presentation-skills': Presentation,
  'interpersonal-skills': UserCheck,
  'customer-understanding': HeartHandshake,
  'relationship-building': Handshake,
  'negotiation-fundamentals': Target,
  'sales-fundamentals': TrendingUp,
  'business-development-fundamentals': Briefcase,
  'problem-solving': Lightbulb,
  teamwork: Users,
  adaptability: RefreshCw,
  'time-management': Clock,
  'ms-office-excel': FileSpreadsheet,
};

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 border-b border-slate-200 bg-[#f4f8ff] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Core Competencies"
          title="Business Development & Professional Capabilities"
          description="Core communication, customer understanding, relationship-building, and business fundamentals supported by practical technical literacy."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CORE_SKILLS.map((skill, idx) => {
            const Icon = SKILL_ICONS[skill.id] ?? Target;
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.035, 0.25) }}
                className="bento-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                    {skill.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {skill.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Supporting Technical & AI Familiarity */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4 }}
          className="bento-card mt-6 flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 sm:text-base">
                Supporting Technical &amp; AI Literacy
              </h3>
              <p className="mt-0.5 text-xs text-slate-600">
                Helpful background for communicating software, SaaS, and AI-enabled products with clarity.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {SUPPORTING_TECHNICAL_SKILLS.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-blue-100 bg-blue-50/60 px-3 py-1.5 text-xs font-medium text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
