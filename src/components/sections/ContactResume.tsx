import { motion } from 'framer-motion';
import { ArrowUpRight, Download, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../SocialIcons';
import { PROFILE } from '../../data/profile';
import SectionHeader from '../SectionHeader';

interface ContactResumeProps {
  onOpenResume: () => void;
}

export default function ContactResume({ onOpenResume }: ContactResumeProps) {
  return (
    <section id="contact" className="scroll-mt-16 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact & Resume"
          title="Let’s Connect"
          description="Open to Business Development Associate (BDA), Business Development Executive (BDE), Sales Development, Client Relationship Management, Business Development Intern, and Customer Acquisition roles."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Contact Links Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45 }}
            className="bento-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-bold text-slate-900">
              Professional Profiles &amp; Location
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Connect with me directly on LinkedIn or view my project repositories on GitHub.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50/50 p-4 transition-all hover:border-blue-400 hover:bg-blue-50"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-600 p-2.5 text-white">
                    <LinkedinIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">LinkedIn</div>
                    <div className="text-xs text-slate-600">rahul-prajapati-aiml</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600" />
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 transition-all hover:border-blue-400 hover:bg-blue-50/50"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-[#0a192f] p-2.5 text-white">
                    <GithubIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">GitHub</div>
                    <div className="text-xs text-slate-600">rahul123996</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600" />
              </a>
            </div>

            <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
              <MapPin className="h-4 w-4 shrink-0 text-blue-600" />
              <span>{PROFILE.location}</span>
            </div>
          </motion.div>

          {/* Resume Download Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between rounded-2xl border border-blue-200 bg-[#0a192f] p-6 text-white shadow-lg shadow-slate-900/10 sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="inline-block rounded-full border border-blue-400/35 bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-200">
                Resume
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                Business Development Resume
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                View a clean, recruiter-ready summary of Rahul Prajapati&apos;s communication
                strengths, internship exposure, projects, education, and VBYLD 2026 recognition, or
                save it directly as a PDF.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenResume}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition-all hover:-translate-y-0.5 hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            >
              <Download className="h-4 w-4" />
              Preview &amp; Download Resume (PDF)
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
