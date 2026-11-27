import { PROFILE } from '../data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#071122] py-8 text-slate-300 no-print">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6 lg:px-8">
        <p>
          &copy; 2026 {PROFILE.name}. Business Development Portfolio.
        </p>
        <p className="font-mono-code text-blue-200/80">
          {PROFILE.location}
        </p>
      </div>
    </footer>
  );
}
